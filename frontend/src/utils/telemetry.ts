export type TelemetryLevel =
  | 'info'
  | 'warn'
  | 'error'

export type TelemetryType = 'ui' | 'api' | 'unknown';

export interface TelemetryEvent {
  type: TelemetryType;
  level: TelemetryLevel;
  message: string;
  timestamp: number;
}

export type TelemetrySender = (event: TelemetryEvent) => void

const defaultSender: TelemetrySender = (event) => {
  switch (event.level) {
    case 'error':
      console.error('[telemetry]', event.message);
      break;
    case 'warn':
      console.warn('[telemetry]', event.message);
      break;

    default:
      console.log('[telemetry]', event.message);
      break;
  }
}

let sender: TelemetrySender = defaultSender

export function setTelemetrySender(fn: TelemetrySender) {
  sender = fn
}

export function telemetry(
  level: TelemetryLevel,
  type: TelemetryType,
  message: string,
) {
  sender({
    level,
    type,
    message,
    timestamp: Date.now(),
  })
}

export const t = {
  info(type: TelemetryType, message: string) {
    telemetry('info', type, message);
  },

  warn(type: TelemetryType, message: string) {
    telemetry('warn', type, message)
  },

  error(type: TelemetryType, message: string) {
    telemetry('error', type, message)
  },
}