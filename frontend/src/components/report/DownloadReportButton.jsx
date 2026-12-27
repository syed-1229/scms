import { useState } from "react";

import { IconDownload } from "../ui/Icons";
import { meApi } from "../../api/me.api";
import { useToast } from "../../context/ToastContext";
import saveBlob from "../../utils/download";

// Downloads the PDF report generated on the server from the student's records
function DownloadReportButton({ className = "btn btn-primary", label = "Download PDF" }) {
  const toast = useToast();
  const [downloading, setDownloading] = useState(false);

  const handleClick = async () => {
    setDownloading(true);

    try {
      const { blob, fileName } = await meApi.downloadReportPdf();
      saveBlob(blob, fileName);
      toast.success("Report downloaded.");
    } catch (err) {
      toast.error(
        err.status === 404
          ? "No student record is linked to your account."
          : "Couldn't generate the report. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button type="button" className={className} onClick={handleClick} disabled={downloading}>
      <IconDownload width={15} height={15} />
      {downloading ? "Preparing…" : label}
    </button>
  );
}

export default DownloadReportButton;
