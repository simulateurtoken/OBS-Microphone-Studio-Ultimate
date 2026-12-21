#include "oms_pcm.h"
#ifdef OMS_WDK
#define ZERO RtlZeroMemory
#else
#include <string.h>
#define ZERO(p,n) memset((p),0,(n))
#endif

static void reset(oms_pcm *q) {
    ZERO(q->data,sizeof q->data);
    q->read=0; q->used=0;
}
void oms_pcm_init(oms_pcm *q) {
    ZERO(q,sizeof *q);
}
void oms_pcm_set_running(oms_pcm *q,int render,int capture) {
    oms_u32 r=render!=0, c=capture!=0;
    /* Never retain samples across STOP, PAUSE, close or new stream start. */
    if(q->render_active!=r || q->capture_active!=c) reset(q);
    q->render_active=r; q->capture_active=c;
}
oms_u32 oms_pcm_push(oms_pcm *q,const oms_frame *frames,oms_u32 count) {
    if(!q||!frames||!count||count>OMS_MAX_PACKET||!q->render_active||!q->capture_active)return 0;
    /* Keep freshest audio, bound latency; only ever process finite packet sizes. */
    oms_u32 free=OMS_CAPACITY-q->used;
    if(count>free) {
        oms_u32 discard=count-free;
        q->read=(q->read+discard)%OMS_CAPACITY;
        q->used-=discard;
    }
    for(oms_u32 i=0;i<count;i++) q->data[(q->read+q->used+i)%OMS_CAPACITY]=frames[i];
    q->used+=count;
    return count;
}
oms_u32 oms_pcm_pull(oms_pcm *q,oms_frame *frames,oms_u32 count) {
    if(!q||!frames||!count||count>OMS_MAX_PACKET)return 0; /* invalid packet: caller handles error */
    oms_u32 take=(q->render_active&&q->capture_active)?(count<q->used?count:q->used):0;
    for(oms_u32 i=0;i<take;i++) {
        oms_u32 index=(q->read+i)%OMS_CAPACITY;
        frames[i]=q->data[index];
        q->data[index].left=0; q->data[index].right=0;
    }
    q->read=(q->read+take)%OMS_CAPACITY;
    q->used-=take;
    ZERO(frames+take,(count-take)*sizeof *frames);
    return take;
}
