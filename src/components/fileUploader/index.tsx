


import { useState, useRef, useEffect, useCallback } from "react";
import * as LR from "@uploadcare/blocks";
import { OutputFileEntry } from "@uploadcare/blocks";
import blocksStyles from "@uploadcare/blocks/web/lr-file-uploader-regular.min.css?url";
import { FileEntry } from "@/types";

LR.registerBlocks(LR);

interface IFileUploaderProps {
  fileEntry: FileEntry;
  onChange: (fileEntry: FileEntry) => void;
  preview: boolean;
}

const FileUploader: React.FunctionComponent<IFileUploaderProps> = ({fileEntry, onChange, preview,}) => {
  const [uploadedFiles, setUploadedFiles] = useState<OutputFileEntry[]>([]);
  const ctxProviderRef = useRef<typeof LR.UploadCtxProvider.prototype & LR.UploadCtxProvider>(null);
  type UploadcareFile = OutputFileEntry & { isUploaded?: boolean; cdnUrl?: string };

  const handleRemoveClick = useCallback(
      (uuid: OutputFileEntry["uuid"]) =>
          onChange({ files: fileEntry.files.filter((f) => f.uuid !== uuid) }),
      [fileEntry.files, onChange]
  );

  useEffect(() => {
    const provider = ctxProviderRef.current;
    const handleUploadEvent = (e: Event) => {
      const ce = e as CustomEvent<UploadcareFile[]>;
      if (!ce.detail || ce.detail.length === 0) return;

      // Only fully uploaded files. Add fallback cdnUrl if missing.
      const uploaded: UploadcareFile[] = ce.detail
        .filter((f) => f.isUploaded !== false)
        .map((f) => ({
          ...f,
          cdnUrl: f.cdnUrl || (f.uuid ? `https://ucarecdn.com/${f.uuid}/` : undefined),
        }));

      if (uploaded.length > 0) {
        setUploadedFiles(uploaded);
        // Push to parent immediately so previews appear without waiting for done-flow
        onChange({ files: uploaded });
      }
    };
    provider?.addEventListener("data-output", handleUploadEvent as EventListener);
    return () => {
      provider?.removeEventListener("data-output", handleUploadEvent as EventListener);
    };
  }, [setUploadedFiles, onChange]);

  useEffect(() => {
    const provider = ctxProviderRef.current;
    const resetUploaderState = () => provider?.uploadCollection.clearAll();

    const handleDoneFlow = () => {
      resetUploaderState();
      setUploadedFiles([]);
    };

    provider?.addEventListener("done-flow", handleDoneFlow as EventListener);

    return () => {
      provider?.removeEventListener("done-flow", handleDoneFlow as EventListener);
    };
  }, [fileEntry, onChange, uploadedFiles, setUploadedFiles]);

  return (
      <div>
        <lr-config
            ctx-name="my-uploader"
            //  pubkey="b9a1251f34a1f23b2fc2"
           // pubkey="74e63f3a7042561655f6"
           pubkey="8d7798d7eadfbdbe5cc2"
            multiple={preview}
            confirmUpload={false}
            removeCopyright={true}
            imgOnly={true}
        ></lr-config>

        <lr-file-uploader-regular
            ctx-name="my-uploader"
            css-src={blocksStyles}
        ></lr-file-uploader-regular>

        <lr-upload-ctx-provider ctx-name="my-uploader" ref={ctxProviderRef} />

        {preview ? (
            <div className="grid grid-cols-2 gap-4 mt-8">
              {fileEntry.files.map((file) => {
                const baseUrl = file.cdnUrl || (file.uuid ? `https://ucarecdn.com/${file.uuid}/` : "");
                return (
                  <div key={file.uuid} className="relative">
                    {baseUrl ? (
                      <img
                        src={`${baseUrl}-/format/auto/-/quality/smart/-/scale_crop/300x300/center/`}
                        alt={file.name || "preview"}
                        className="rounded-lg object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-24 bg-gray-200 rounded-lg" />
                    )}

                    <div className="cursor-pointer flex justify-center absolute -right-2 -top-2 bg-white border-2 border-slate-800  rounded-full w-7 h-7">
                      <button
                          className="text-slate-800 text-center"
                          type="button"
                          onClick={() => handleRemoveClick(file.uuid)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
        ) : (
            <></>
        )}
      </div>
  );
};

export default FileUploader;

