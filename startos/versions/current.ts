import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.9.3:0',
  releaseNotes: {
    en_US:
      'Updated Radicale to 3.9.3. Apple Calendar can create Webcal subscriptions, and Apple Contacts can sync its My Card. Fixes several requests that failed with server errors, calendar searches that missed matching events, and recurring-event exceptions reported twice. Moving entire collections remains disabled on StartOS. Full release notes: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    es_ES:
      'Radicale actualizado a 3.9.3. Calendario de Apple puede crear suscripciones Webcal y Contactos de Apple puede sincronizar la tarjeta personal. Corrige varias solicitudes que fallaban con errores del servidor, búsquedas de calendario que omitían eventos coincidentes y excepciones de eventos recurrentes que aparecían dos veces. En StartOS sigue sin ser posible mover colecciones completas. Notas completas: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    de_DE:
      'Radicale auf 3.9.3 aktualisiert. Apple Kalender kann Webcal-Abonnements anlegen und Apple Kontakte kann die eigene Karte synchronisieren. Behebt mehrere Anfragen, die mit Serverfehlern scheiterten, Kalendersuchen, die passende Termine übersahen, und doppelt gemeldete Ausnahmen wiederkehrender Termine. Das Verschieben ganzer Sammlungen bleibt auf StartOS deaktiviert. Vollständige Versionshinweise: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    pl_PL:
      'Zaktualizowano Radicale do 3.9.3. Kalendarz Apple może tworzyć subskrypcje Webcal, a Kontakty Apple mogą synchronizować wizytówkę „Moja karta”. Naprawia kilka żądań kończących się błędem serwera, wyszukiwania w kalendarzu pomijające pasujące wydarzenia oraz podwójnie zgłaszane wyjątki wydarzeń cyklicznych. Przenoszenie całych kolekcji w StartOS nadal jest wyłączone. Pełne informacje: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    fr_FR:
      'Radicale passe à la version 3.9.3. Calendrier d’Apple peut créer des abonnements Webcal et Contacts d’Apple peut synchroniser sa fiche personnelle. Corrige plusieurs requêtes qui échouaient avec une erreur du serveur, des recherches de calendrier qui manquaient des événements correspondants et des exceptions d’événements récurrents signalées deux fois. Le déplacement de collections entières reste désactivé sur StartOS. Notes complètes : https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
