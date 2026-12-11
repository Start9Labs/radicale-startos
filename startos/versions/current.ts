import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.9.3:1',
  releaseNotes: {
    en_US:
      'Radicale stops without waiting for a running health check to finish.',
    es_ES:
      'Radicale se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Radicale wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Radicale zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Radicale s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
