'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

interface ProtocolSpec {
  id: string;
  name: string;
  transport: string;
  runtime: string;
  target: string;
  frame: string;
}

const PROTOCOLS: ProtocolSpec[] = [
  {
    id: 'modbus',
    name: 'Modbus',
    transport: 'TCP / RTU (RS-485)',
    runtime: 'Async Python server · Port 502',
    target: 'BMS / Power Meters',
    frame: 'FC03 40001..40012 · 230.4V 7.9A PF 0.91',
  },
  {
    id: 'bacnet',
    name: 'BACnet',
    transport: 'BACnet/IP (UDP 47808)',
    runtime: 'Object-mapped AI/BI stack',
    target: 'Building Management System',
    frame: 'AI:104 RackTemp=24.2°C · COV subscribed',
  },
  {
    id: 'opcua',
    name: 'OPC-UA',
    transport: 'TCP Binary + X.509',
    runtime: 'Address-space node server',
    target: 'Factory SCADA / MES',
    frame: 'ns=2;s=Rack01.LoadKW -> 6.60 kW [Good]',
  },
  {
    id: 'profinet',
    name: 'PROFINET',
    transport: 'Real-Time Ethernet (RT)',
    runtime: 'Native C core · Cyclic IO',
    target: 'Siemens PLC / Industrial IO',
    frame: 'Slot 1 Subslot 1 · Cycle 4ms · Status OK',
  },
  {
    id: 'goose',
    name: 'GOOSE',
    transport: 'Raw L2 Multicast (IEC 61850)',
    runtime: 'Low-latency L2 publisher',
    target: 'Substation Protection IED',
    frame: 'stNum=14 sqNum=02 · TripAlarm=FALSE',
  },
  {
    id: 'snmpv3',
    name: 'SNMPv3',
    transport: 'UDP 161 · AuthPriv AES-128',
    runtime: 'MIB-II + custom enterprise OID',
    target: 'NOC / NMS Monitoring',
    frame: 'OID .1.3.6.1.4.1.x.12 -> 6600 W',
  },
  {
    id: 'iec104',
    name: 'IEC-104',
    transport: 'TCP 2404 · APCI/ASDU',
    runtime: 'Event-driven telemetry slave',
    target: 'Utility Grid SCADA',
    frame: 'M_ME_NC_1 IOA=3012 · Val=49.98 Hz',
  },
  {
    id: 'eip',
    name: 'EtherNet/IP',
    transport: 'CIP over TCP/UDP 44818',
    runtime: 'Implicit cyclic assembly',
    target: 'Rockwell / Automation PLC',
    frame: 'Asm 101 · 32B input · RPI 20ms',
  },
  {
    id: 'sparkplug',
    name: 'Sparkplug B',
    transport: 'MQTT + Protobuf Payload',
    runtime: 'Birth / Death state sync',
    target: 'Unified Namespace Broker',
    frame: 'spBv1.0/site/DDATA/node04 · seq=88',
  },
  {
    id: 'ocpp',
    name: 'OCPP',
    transport: 'WebSocket JSON-RPC 1.6J',
    runtime: 'Charge-point telemetry bridge',
    target: 'EV Charger Management',
    frame: 'MeterValues · Wh=14280 · Connector=1',
  },
  {
    id: 'i2c',
    name: 'I2C',
    transport: 'Embedded Linux /dev/i2c-1',
    runtime: 'Polled local sensor daemon',
    target: 'On-board Rack Sensors',
    frame: '0x40 INA226 · Bus=12.02V Shunt=1.84A',
  },
];

export function ProtocolRouterWidget({ layoutId = 'protocol-pill' }: { layoutId?: string }) {
  const [selectedId, setSelectedId] = useState<string>('profinet');
  const active = PROTOCOLS.find((p) => p.id === selectedId) ?? PROTOCOLS[0];

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5 space-y-4">
      {/* Minimalist 3-stage architecture path */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
        <span className="px-2 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)]">
          Shared MQTT Bus
        </span>
        <ArrowRight className="h-3 w-3 shrink-0" />
        <span className="px-2 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]">
          NexaBrick-Node
        </span>
        <ArrowRight className="h-3 w-3 shrink-0" />
        <span className="px-2 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] font-medium">
          {active.name}
        </span>
      </div>

      {/* 11-protocol selector */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Industrial protocols">
        {PROTOCOLS.map((protocol) => {
          const isActive = protocol.id === active.id;
          return (
            <button
              key={protocol.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(protocol.id)}
              className={`relative px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                isActive
                  ? 'text-[var(--btn-ink)]'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink)] border border-[var(--border)] bg-[var(--surface)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                  className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                />
              )}
              <span className="relative z-10">{protocol.name}</span>
            </button>
          );
        })}
      </div>

      {/* Crisp 3-row live telemetry readout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.14 }}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] font-mono text-[11px] tabular-nums"
        >
          <div className="grid grid-cols-[84px_1fr] gap-2 px-3 py-2">
            <span className="text-[var(--ink-muted)]">Transport</span>
            <span className="text-[var(--ink)] truncate">{active.transport}</span>
          </div>
          <div className="grid grid-cols-[84px_1fr] gap-2 px-3 py-2">
            <span className="text-[var(--ink-muted)]">Runtime</span>
            <span className="text-[var(--ink)] truncate">{active.runtime}</span>
          </div>
          <div className="grid grid-cols-[84px_1fr] gap-2 px-3 py-2">
            <span className="text-[var(--ink-muted)]">Target</span>
            <span className="text-[var(--ink-secondary)] truncate">{active.target}</span>
          </div>
          <div className="px-3 py-2 bg-[var(--bg-subtle)] text-[var(--ink-secondary)] truncate">
            {active.frame}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

type WaveStage = 0 | 1 | 2 | 3;
type RolloutHealth = 'healthy' | 'halted' | 'rolled-back';

const WAVE_STAGES: Array<{ label: string; short: string; targetNodes: number }> = [
  { label: 'Draft (SHA-256)', short: 'Draft', targetNodes: 0 },
  { label: '10% Canary', short: '10%', targetNodes: 15 },
  { label: '50% Wave', short: '50%', targetNodes: 74 },
  { label: '100% Fleet', short: '100%', targetNodes: 148 },
];

const TOTAL_NODES = 148;
const NEW_DIGEST = 'sha256:9f4c...2a8e';
const PREV_DIGEST = 'sha256:7b1e...4d0c';

export function OtaRolloutWidget() {
  const [stage, setStage] = useState<WaveStage>(1);
  const [health, setHealth] = useState<RolloutHealth>('healthy');
  const rollbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rollbackTimerRef.current) {
        window.clearTimeout(rollbackTimerRef.current);
      }
    };
  }, []);

  const clearRollbackTimer = () => {
    if (rollbackTimerRef.current) {
      window.clearTimeout(rollbackTimerRef.current);
      rollbackTimerRef.current = null;
    }
  };

  const handleAdvance = () => {
    clearRollbackTimer();
    if (health !== 'healthy') {
      setHealth('healthy');
      setStage(1);
      return;
    }
    setStage((prev) => (prev < 3 ? ((prev + 1) as WaveStage) : 3));
  };

  const handleInjectFault = () => {
    clearRollbackTimer();
    if (stage === 0) {
      setStage(1);
    }
    setHealth('halted');
    rollbackTimerRef.current = window.setTimeout(() => {
      setHealth('rolled-back');
      setStage(0);
    }, 1100);
  };

  const handleReset = () => {
    clearRollbackTimer();
    setHealth('healthy');
    setStage(0);
  };

  const currentStage = WAVE_STAGES[stage];
  const converged =
    health === 'halted'
      ? Math.max(1, currentStage.targetNodes - 3)
      : health === 'rolled-back'
        ? TOTAL_NODES
        : currentStage.targetNodes;
  const healthyCount = health === 'halted' ? TOTAL_NODES - 3 : TOTAL_NODES;
  const activeDigest = health === 'healthy' && stage > 0 ? NEW_DIGEST : PREV_DIGEST;

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 sm:p-5 space-y-4">
      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
          <span
            className="h-1.5 w-1.5 rounded-full shrink-0"
            style={{
              backgroundColor:
                health === 'halted' ? 'var(--status-fault)' : 'var(--status-live)',
            }}
          />
          <span>
            {health === 'halted'
              ? 'HALTED · Health probe breach — rolling back...'
              : health === 'rolled-back'
                ? 'Auto-rollback complete · Previous digest restored'
                : `Active wave · ${currentStage.label}`}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
          45s reconcile
        </span>
      </div>

      {/* 4-stage progress bar */}
      <div className="grid grid-cols-4 gap-1.5">
        {WAVE_STAGES.map((item, index) => {
          const isReached = health !== 'rolled-back' && index <= stage;
          const isCurrent = index === stage;
          return (
            <div key={item.label} className="space-y-1.5">
              <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: isReached ? '100%' : '0%' }}
                  transition={{ duration: 0.25 }}
                  className="h-full rounded-full"
                  style={{
                    backgroundColor:
                      health === 'halted' && isCurrent
                        ? 'var(--status-fault)'
                        : 'var(--ink)',
                  }}
                />
              </div>
              <p
                className={`font-mono text-[10px] truncate ${
                  isCurrent ? 'text-[var(--ink)] font-medium' : 'text-[var(--ink-muted)]'
                }`}
              >
                {item.short}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tabular counters */}
      <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)] text-[10px]">Converged</div>
          <div className="text-[var(--ink)] font-medium mt-0.5">
            {converged}/{TOTAL_NODES}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)] text-[10px]">Healthy</div>
          <div className="text-[var(--ink)] font-medium mt-0.5">
            {healthyCount}/{TOTAL_NODES}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div className="text-[var(--ink-muted)] text-[10px]">Digest</div>
          <div className="text-[var(--ink)] font-medium mt-0.5 truncate">{activeDigest}</div>
        </div>
      </div>

      {/* Action controls */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleAdvance}
          disabled={health === 'healthy' && stage === 3}
          className="inline-flex items-center h-8 px-3 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-xs font-medium hover:opacity-90 disabled:opacity-40 transition-opacity"
        >
          {health === 'healthy' && stage === 3 ? 'Fleet converged' : 'Advance wave'}
        </button>
        <button
          type="button"
          onClick={handleInjectFault}
          disabled={health === 'halted'}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] disabled:opacity-40 transition-colors"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          Inject fault
        </button>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset rollout simulator"
          className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors ml-auto"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>
    </div>
  );
}
