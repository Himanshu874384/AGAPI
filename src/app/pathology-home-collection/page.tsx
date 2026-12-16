import { permanentRedirect } from "next/navigation";

export default function PathologyHomeCollectionRedirect() {
  permanentRedirect("/services/pathology-sample-collection");
}
