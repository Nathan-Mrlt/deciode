import * as React from "react";
import debounce from "lodash.debounce";

/**
 * useAutoSave
 *
 * @param {Function} saveFunction - async function to call for saving
 * @param {any} data - data to watch for changes and autosave
 * @param {boolean} dataLoaded - flag to check if data is loaded
 * @param {number} delay - debounce delay in ms (default: 2000)
 */

export function useAutoSave(saveFunction, data, dataLoaded, delay = 2000) {
  // Pour garder la version la plus récente de saveFunction
  const saveRef = React.useRef(saveFunction);
  const [hasInitialized, setHasInitialized] = React.useState(false);

  React.useEffect(() => {
    saveRef.current = saveFunction;
  }, [saveFunction]);

  // Définir la fonction de sauvegarde debouncee
  const debouncedSave = React.useRef(
    debounce(async (nextData) => {
      await saveRef.current(nextData);
    }, delay)
  );

  React.useEffect(() => {
    // Si les données sont chargées ET ce n'est pas la première fois
    if (dataLoaded && hasInitialized) {
      debouncedSave.current(data);
    }

    // Marquer comme initialisé une fois que les données sont chargées
    if (dataLoaded && !hasInitialized) {
      setHasInitialized(true);
    }

    // Cleanup: annule la requête si data change avant délai ou unmount
    return () => {
      debouncedSave.current.flush();
      debouncedSave.current.cancel();
    };
  }, [data, dataLoaded, delay]);
}
