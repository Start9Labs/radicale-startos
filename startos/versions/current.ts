import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.9.3:0',
  releaseNotes: {
    en_US:
      'Updated Radicale to 3.9.3. Calendars and address books can now be renamed or moved from clients that support it, Apple Calendar can create webcal subscriptions, and Apple Contacts can sync its My Card. Fixes several requests that failed with server errors, calendar searches that missed matching events, and recurring-event exceptions reported twice. Full release notes: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    es_ES:
      'Radicale actualizado a 3.9.3. Ahora los calendarios y las libretas de direcciones se pueden renombrar o mover desde los clientes que lo admiten, Apple Calendar puede crear suscripciones webcal y Apple Contacts puede sincronizar su tarjeta personal. Corrige varias solicitudes que fallaban con errores del servidor, búsquedas de calendario que omitían eventos coincidentes y excepciones de eventos recurrentes que aparecían dos veces. Notas completas: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    de_DE:
      'Radicale auf 3.9.3 aktualisiert. Kalender und Adressbücher lassen sich jetzt in Clients, die das unterstützen, umbenennen oder verschieben, Apple Kalender kann Webcal-Abonnements anlegen, und Apple Kontakte kann seine eigene Karte synchronisieren. Behebt mehrere Anfragen, die mit Serverfehlern scheiterten, Kalendersuchen, die passende Termine übersahen, und doppelt gemeldete Ausnahmen wiederkehrender Termine. Vollständige Versionshinweise: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    pl_PL:
      'Zaktualizowano Radicale do 3.9.3. Kalendarze i książki adresowe można teraz zmieniać nazwę lub przenosić z klientów, które to obsługują, Kalendarz Apple może tworzyć subskrypcje webcal, a Kontakty Apple mogą synchronizować wizytówkę „Moja karta”. Naprawia kilka żądań kończących się błędem serwera, wyszukiwania w kalendarzu pomijające pasujące wydarzenia oraz podwójnie zgłaszane wyjątki wydarzeń cyklicznych. Pełne informacje: https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
    fr_FR:
      'Radicale passe à la version 3.9.3. Les calendriers et carnets d’adresses peuvent désormais être renommés ou déplacés depuis les clients qui le prennent en charge, Apple Calendrier peut créer des abonnements webcal et Apple Contacts peut synchroniser sa fiche personnelle. Corrige plusieurs requêtes qui échouaient avec une erreur du serveur, des recherches de calendrier qui manquaient des événements correspondants et des exceptions d’événements récurrents signalées deux fois. Notes complètes : https://github.com/Kozea/Radicale/releases/tag/v3.9.3',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
