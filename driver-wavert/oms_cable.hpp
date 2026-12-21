#pragma once
/* OMS-specific, private adapter state. Nonpaged. No user pointer or file IO.
   Called at <= DISPATCH_LEVEL under the WaveRT position lock, then this lock.
   Never calls back into PortCls or acquires other locks. */
#define OMS_WDK 1
#include "oms_pcm.h"

class OmsCable {
    KSPIN_LOCK lock;
    oms_pcm pcm;
    const void* render;
    const void* capture;
    bool protectedRender;
    void refresh() {
        oms_pcm_set_running(&pcm, render && !protectedRender, capture != nullptr);
    }
public:
    void Init() {
        KeInitializeSpinLock(&lock);
        oms_pcm_init(&pcm);
        render = capture = nullptr;
        protectedRender = false;
    }
    void State(const void* owner, bool isCapture, bool running, bool blocked) {
        KIRQL irql;
        KeAcquireSpinLock(&lock,&irql);
        const void*& slot = isCapture ? capture : render;
        if(running && (!slot || slot==owner)) {
            if(slot!=owner) {
                oms_pcm_init(&pcm);
                slot=owner;
            }
            if(!isCapture) protectedRender=blocked;
        } else if(!running && slot==owner) {
            slot=nullptr;
            oms_pcm_init(&pcm);
            if(!isCapture) protectedRender=false;
        }
        refresh();
        KeReleaseSpinLock(&lock,irql);
    }
    void Protect(const void* owner, bool blocked) {
        KIRQL irql;
        KeAcquireSpinLock(&lock,&irql);
        if(render==owner) {
            protectedRender=blocked;
            refresh();
        }
        KeReleaseSpinLock(&lock,irql);
    }
    void Transfer(const void* owner, bool isCapture, BYTE* dma, ULONG size,
                  ULONGLONG linear, ULONG bytes) {
        if(!dma || !size || !bytes) return;
        // Only stereo signed PCM16; avoid unaligned access or replay after stalls.
        static_assert(sizeof(oms_frame)==4,"PCM16 stereo");
        KIRQL irql;
        KeAcquireSpinLock(&lock,&irql);
        bool valid = !(size%4 || linear%4 || bytes%4) &&
                     bytes<=size && bytes<=OMS_CAPACITY*sizeof(oms_frame);
        if(!valid) {
            if(isCapture) RtlZeroMemory(dma,size);
            oms_pcm_init(&pcm);
            refresh();
        } else {
            ULONG offset=(ULONG)(linear%size);
            while(bytes) {
                ULONG step=min(min(bytes,size-offset),OMS_MAX_PACKET*4UL);
                auto frames=reinterpret_cast<oms_frame*>(dma+offset);
                if(isCapture) {
                    if(capture==owner) oms_pcm_pull(&pcm,frames,step/4);
                    else RtlZeroMemory(frames,step);
                } else if(render==owner&&!protectedRender) {
                    oms_pcm_push(&pcm,frames,step/4);
                }
                bytes-=step;
                offset=(offset+step)%size;
            }
        }
        KeReleaseSpinLock(&lock,irql);
    }
};
