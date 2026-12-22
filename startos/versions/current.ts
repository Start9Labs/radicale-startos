import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.9.4:0',
  releaseNotes: {
    en_US:
      'Updated Radicale to 3.9.4. Fixes several crashes and slow responses when saving or searching recurring events and tasks, and tightens validation of password entries and uploaded calendar items. Full notes: https://github.com/Kozea/Radicale/releases/tag/v3.9.4',
    es_ES:
      'Radicale actualizado a 3.9.4. Corrige varios fallos y respuestas lentas al guardar o buscar eventos y tareas recurrentes, y refuerza la validación de las entradas de contraseña y de los elementos de calendario subidos. Notas completas: https://github.com/Kozea/Radicale/releases/tag/v3.9.4',
    de_DE:
      'Radicale auf 3.9.4 aktualisiert. Behebt mehrere Abstürze und langsame Antworten beim Speichern oder Durchsuchen wiederkehrender Termine und Aufgaben und verschärft die Prüfung von Passworteinträgen und hochgeladenen Kalendereinträgen. Vollständige Hinweise: https://github.com/Kozea/Radicale/releases/tag/v3.9.4',
    pl_PL:
      'Zaktualizowano Radicale do 3.9.4. Naprawia kilka awarii i powolnych odpowiedzi przy zapisywaniu lub wyszukiwaniu cyklicznych wydarzeń i zadań oraz zaostrza sprawdzanie wpisów haseł i przesyłanych elementów kalendarza. Pełne informacje: https://github.com/Kozea/Radicale/releases/tag/v3.9.4',
    fr_FR:
      'Radicale mis à jour vers 3.9.4. Corrige plusieurs plantages et réponses lentes lors de l’enregistrement ou de la recherche d’événements et de tâches récurrents, et renforce la validation des entrées de mot de passe et des éléments de calendrier envoyés. Notes complètes : https://github.com/Kozea/Radicale/releases/tag/v3.9.4',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
