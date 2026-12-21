#ifndef OMS_RING_H
#define OMS_RING_H
#include <stddef.h>
#include <stdint.h>
#include <stdatomic.h>
/* User-mode prototype: one producer and one consumer, 48 kHz mono PCM float.
   This is not a Windows device driver. No allocation, locks or I/O on the audio path. */
#define OMS_RING_FRAMES 16384u
typedef struct {
    _Atomic uint32_t write_index, read_index;
    float samples[OMS_RING_FRAMES];
} oms_ring;
void oms_ring_init(oms_ring *ring);
size_t oms_ring_write(oms_ring *ring, const float *input, size_t frames);
size_t oms_ring_read(oms_ring *ring, float *output, size_t frames);
#endif
