import * as React from "react";

import {
  getDeliverableThumbnail,
  updateThumbnail,
  deleteThumbnail,
} from "@/services";

export function useThumbnail(deliverableId) {
  const [deliverableThumbnail, setDeliverableThumbnail] = React.useState(null);

  React.useEffect(() => {
    getDeliverableThumbnail(deliverableId).then(
      (thumbnail) => thumbnail && setDeliverableThumbnail(thumbnail)
    );
  }, []);

  const onChangeThumbnail = (formData) => {
    updateThumbnail(deliverableId, formData).then((thumbnail) =>
      setDeliverableThumbnail(thumbnail)
    );
  };

  const onDeleteThumbnail = () => {
    deleteThumbnail(deliverableId).then(() => setDeliverableThumbnail(null));
  };

  return [deliverableThumbnail, { onChangeThumbnail, onDeleteThumbnail }];
}
