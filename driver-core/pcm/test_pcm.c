#include "oms_pcm.h"
#include <assert.h>
#include <stdio.h>
#include <string.h>
static void zeros(oms_frame *f,unsigned n) {
    for(unsigned i=0;i<n;i++) assert(f[i].left==0 && f[i].right==0);
}
int main(void) {
    oms_pcm a,b;
    oms_pcm_init(&a); oms_pcm_init(&b);
    oms_frame in[OMS_MAX_PACKET], out[OMS_MAX_PACKET];
    for(unsigned i=0;i<OMS_MAX_PACKET;i++)in[i]=(oms_frame){(oms_i16)(i+1),(oms_i16)(-((int)i+1))};
    assert(oms_pcm_push(&a,in,10)==0);
    memset(out,1,sizeof out); assert(oms_pcm_pull(&a,out,10)==0); zeros(out,10);
    oms_pcm_set_running(&a,1,1);
    assert(oms_pcm_push(&a,in,10)==10);
    assert(oms_pcm_pull(&a,out,20)==10); assert(!memcmp(in,out,10*sizeof *out)); zeros(out+10,10);
    puts("PASS stereo ordering and underrun");
    for(unsigned k=0;k<5;k++) {
        for(unsigned i=0;i<OMS_MAX_PACKET;i++) in[i]=(oms_frame){(oms_i16)(k+1), (oms_i16)(-((int)k+1))};
        assert(oms_pcm_push(&a,in,OMS_MAX_PACKET)==OMS_MAX_PACKET);
    }
    for(unsigned k=0;k<4;k++) {
        assert(oms_pcm_pull(&a,out,OMS_MAX_PACKET)==OMS_MAX_PACKET);
        for(unsigned i=0;i<OMS_MAX_PACKET;i++)assert(out[i].left==(int)k+2&&out[i].right==-((int)k+2));
    }
    puts("PASS overflow and queue wrap");
    assert(oms_pcm_push(&a,in,20)==20);
    oms_pcm_set_running(&a,1,0); oms_pcm_set_running(&a,1,1);
    assert(oms_pcm_pull(&a,out,20)==0); zeros(out,20); zeros(a.data,OMS_CAPACITY);
    puts("PASS session reset and audio privacy");
    assert(oms_pcm_push(&a,in,20)==20);
    oms_pcm_set_running(&b,1,1);
    assert(oms_pcm_pull(&b,out,20)==0); zeros(out,20);
    assert(oms_pcm_push(&a,in,OMS_MAX_PACKET+1)==0);
    assert(oms_pcm_pull(&a,out,OMS_MAX_PACKET+1)==0);
    assert(oms_pcm_pull(&a,out,20)==20);
    puts("PASS isolated adapters, packet bounds");
    for(unsigned k=0;k<10000;k++) {
        assert(oms_pcm_push(&a,in,997)==997);
        assert(oms_pcm_pull(&a,out,997)==997);
        assert(!memcmp(in,out,997*sizeof *out));
    }
    puts("PASS 9,970,000 frames via repeated wrap");
    return 0;
}
