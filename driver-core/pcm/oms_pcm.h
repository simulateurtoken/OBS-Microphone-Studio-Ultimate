#ifndef OMS_PCM_H
#define OMS_PCM_H
/* Original OMS transport. Only for integration in a future WaveRT miniport.
   No device registration, no public IOCTL, no kernel driver entry point.
   Caller must serialize every operation, with nonpaged buffers at DISPATCH_LEVEL. */
#ifdef OMS_WDK
#include <ntddk.h>
typedef ULONG oms_u32;
typedef SHORT oms_i16;
#else
#include <stdint.h>
typedef uint32_t oms_u32;
typedef int16_t oms_i16;
#endif
enum { OMS_RATE = 48000, OMS_CHANNELS = 2, OMS_CAPACITY = 4096, OMS_MAX_PACKET = 1024 };
typedef struct { oms_i16 left,right; } oms_frame;
typedef struct {
    oms_u32 read, used, render_active, capture_active;
    oms_frame data[OMS_CAPACITY];
} oms_pcm;
void oms_pcm_init(oms_pcm *q);
void oms_pcm_set_running(oms_pcm *q, int render, int capture);
oms_u32 oms_pcm_push(oms_pcm *q,const oms_frame *frames,oms_u32 count);
oms_u32 oms_pcm_pull(oms_pcm *q,oms_frame *frames,oms_u32 count);
#endif
