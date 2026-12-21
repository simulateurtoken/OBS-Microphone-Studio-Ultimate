#include "oms_ring.h"
#include <string.h>
_Static_assert((OMS_RING_FRAMES & (OMS_RING_FRAMES-1u)) == 0, "power of two required");
_Static_assert(OMS_RING_FRAMES < UINT32_MAX/2u, "counter wrapping invariant");
void oms_ring_init(oms_ring *r) {
    atomic_init(&r->write_index,0);
    atomic_init(&r->read_index,0);
    memset(r->samples,0,sizeof r->samples);
}
size_t oms_ring_write(oms_ring *r, const float *input, size_t frames) {
    if (!r || !input || !frames) return 0;
    uint32_t w=atomic_load_explicit(&r->write_index,memory_order_relaxed);
    uint32_t read=atomic_load_explicit(&r->read_index,memory_order_acquire);
    uint32_t used=w-read;
    if (used>OMS_RING_FRAMES) return 0;
    size_t n=frames<OMS_RING_FRAMES-used?frames:OMS_RING_FRAMES-used;
    for (size_t i=0;i<n;++i) r->samples[(w+(uint32_t)i)&(OMS_RING_FRAMES-1u)]=input[i];
    atomic_store_explicit(&r->write_index,w+(uint32_t)n,memory_order_release);
    return n; /* drop newest frames on overflow, never overwrite unread data */
}
size_t oms_ring_read(oms_ring *r, float *output, size_t frames) {
    if (!r || !output || !frames) return 0;
    uint32_t read=atomic_load_explicit(&r->read_index,memory_order_relaxed);
    uint32_t w=atomic_load_explicit(&r->write_index,memory_order_acquire);
    uint32_t used=w-read;
    if (used>OMS_RING_FRAMES) used=0;
    size_t n=frames<used?frames:used;
    for (size_t i=0;i<n;++i) output[i]=r->samples[(read+(uint32_t)i)&(OMS_RING_FRAMES-1u)];
    for (size_t i=n;i<frames;++i) output[i]=0.0f;
    atomic_store_explicit(&r->read_index,read+(uint32_t)n,memory_order_release);
    return n; /* silence on underrun */
}
