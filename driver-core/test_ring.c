#include "oms_ring.h"
#include <assert.h>
#include <stdio.h>
#include <pthread.h>
#include <sched.h>
static oms_ring ring;
static float input[OMS_RING_FRAMES+1], output[OMS_RING_FRAMES+1];
static void *producer(void *ignored) {
    (void)ignored;
    for(unsigned i=1;i<=200000u;++i) {float v=(float)i;while(!oms_ring_write(&ring,&v,1))sched_yield();}
    return NULL;
}
static void *consumer(void *ignored) {
    (void)ignored;
    for(unsigned i=1;i<=200000u;++i) {float v;while(!oms_ring_read(&ring,&v,1))sched_yield();assert(v==(float)i);}
    return NULL;
}
int main(void) {
    oms_ring_init(&ring);
    assert(oms_ring_read(&ring,output,4)==0);
    for(int i=0;i<4;i++)assert(output[i]==0);
    for(unsigned i=0;i<OMS_RING_FRAMES+1u;i++)input[i]=(float)i;
    assert(oms_ring_write(&ring,input,OMS_RING_FRAMES+1u)==OMS_RING_FRAMES);
    assert(oms_ring_write(&ring,input,1)==0);
    assert(oms_ring_read(&ring,output,OMS_RING_FRAMES+1u)==OMS_RING_FRAMES);
    for(unsigned i=0;i<OMS_RING_FRAMES;i++)assert(output[i]==input[i]);
    assert(output[OMS_RING_FRAMES]==0);
    oms_ring_init(&ring);
    atomic_store(&ring.write_index,UINT32_MAX-1u);
    atomic_store(&ring.read_index,UINT32_MAX-1u);
    assert(oms_ring_write(&ring,input,4)==4);
    assert(oms_ring_read(&ring,output,5)==4);
    for(int i=0;i<4;i++)assert(output[i]==input[i]);
    assert(output[4]==0);
    oms_ring_init(&ring);
    pthread_t p,c;assert(!pthread_create(&p,NULL,producer,NULL));assert(!pthread_create(&c,NULL,consumer,NULL));
    assert(!pthread_join(p,NULL));assert(!pthread_join(c,NULL));
    printf("4 scenarios passed: silence, full buffer, uint32 wrap, 200000 concurrent frames.\n");
    return 0;
}
