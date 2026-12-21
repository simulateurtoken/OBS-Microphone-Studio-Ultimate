#include "oms_wdk_bridge.h"
void oms_bridge_init(oms_wdk_bridge *b) {
    KeInitializeSpinLock(&b->lock);
    oms_pcm_init(&b->pcm);
}
void oms_bridge_state(oms_wdk_bridge *b,int render,int capture) {
    KIRQL old;
    KeAcquireSpinLock(&b->lock,&old);
    oms_pcm_set_running(&b->pcm,render,capture);
    KeReleaseSpinLock(&b->lock,old);
}
oms_u32 oms_bridge_push(oms_wdk_bridge *b,const oms_frame *f,oms_u32 n) {
    KIRQL old;
    KeAcquireSpinLock(&b->lock,&old);
    oms_u32 result=oms_pcm_push(&b->pcm,f,n);
    KeReleaseSpinLock(&b->lock,old);
    return result;
}
oms_u32 oms_bridge_pull(oms_wdk_bridge *b,oms_frame *f,oms_u32 n) {
    KIRQL old;
    KeAcquireSpinLock(&b->lock,&old);
    oms_u32 result=oms_pcm_pull(&b->pcm,f,n);
    KeReleaseSpinLock(&b->lock,old);
    return result;
}
