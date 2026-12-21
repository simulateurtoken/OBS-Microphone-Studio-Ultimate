#ifndef OMS_WDK_BRIDGE_H
#define OMS_WDK_BRIDGE_H
/* WDK implementation boundary. Allocate an independent bridge per adapter in
   NonPagedPoolNx. Keep it alive until all streams and DPCs have been drained.
   One negotiated render stream and one capture stream, PCM16 stereo 48 kHz.
   This module alone is NOT a WaveRT device or an installable driver. */
#include "oms_pcm.h"
#ifndef OMS_WDK
#error Define OMS_WDK for this module
#endif
typedef struct { KSPIN_LOCK lock; oms_pcm pcm; } oms_wdk_bridge;
_IRQL_requires_max_(PASSIVE_LEVEL)
void oms_bridge_init(_Out_ oms_wdk_bridge *b);
_IRQL_requires_max_(DISPATCH_LEVEL)
void oms_bridge_state(_Inout_ oms_wdk_bridge *b, int render, int capture);
_IRQL_requires_max_(DISPATCH_LEVEL)
oms_u32 oms_bridge_push(_Inout_ oms_wdk_bridge *b,_In_reads_(count) const oms_frame *frames,oms_u32 count);
_IRQL_requires_max_(DISPATCH_LEVEL)
oms_u32 oms_bridge_pull(_Inout_ oms_wdk_bridge *b,_Out_writes_(count) oms_frame *frames,oms_u32 count);
#endif
