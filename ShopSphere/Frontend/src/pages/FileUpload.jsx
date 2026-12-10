
import { useRef, useState, useEffect } from "react";

import {
  Loader2,
  Paperclip,
  Upload,
  X,
  Copy,
  CheckCircle,
  FileText,
  ExternalLink
} from "lucide-react";

import { Button } from "@/components/ui/button";

const UPLOAD_URL = " https://shopsphere-final-1.onrender.com/file/aws";

export default function FileUpload({ onSuccess, onError, accept }) {

  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedData, setUploadedData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  // Image preview URL
  const [preview, setPreview] = useState(null);

  // Generate and clean up image preview
  useEffect(() => {

    if (!file || !file.type.startsWith("image/")) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };

  }, [file]);

  // Select file
  const handleSelect = (e) => {

    const selected = e.target.files?.[0];

    if (selected) {

      setFile(selected);
      setUploadedData(null);
      setCopied(false);
      setError("");

    }

    // Allow selecting the same file again
    e.target.value = "";

  };

  // Upload file to AWS S3
  const handleUpload = async () => {

    if (!file) {
      setError("Please select a file");
      return;
    }

    setUploading(true);
    setError("");

    try {

      const body = new FormData();

      body.append("file", file);

      const res = await fetch(UPLOAD_URL, {
        method: "POST",
        body
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "File upload failed");
      }

      // Your API response:
      // data.message
      // data.file.fileName
      // data.file.fileUrl
      // data.file.fileType
      // data.file.fileSize
      // data.file._id

      if (!data.file || !data.file.fileUrl) {
        throw new Error("Invalid server response");
      }

      setUploadedData(data);

      setFile(null);
      setCopied(false);

      onSuccess?.(data, file);

    } catch (err) {

      console.error("Upload Error:", err);

      setError(err.message || "Upload failed");

      onError?.(err, file);

    } finally {

      setUploading(false);

    }

  };

  // Copy uploaded file URL
  const copyUrl = async () => {

    const url = uploadedData?.file?.fileUrl;

    if (!url) {
      setError("File URL not found");
      return;
    }

    try {

      // Modern Clipboard API
      if (navigator.clipboard && window.isSecureContext) {

        await navigator.clipboard.writeText(url);

      } else {

        // Fallback for unsupported browsers
        const textarea = document.createElement("textarea");

        textarea.value = url;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "0";

        document.body.appendChild(textarea);

        textarea.focus();
        textarea.select();

        const success = document.execCommand("copy");

        document.body.removeChild(textarea);

        if (!success) {
          throw new Error("Copy failed");
        }

      }

      setCopied(true);
      setError("");

    } catch (err) {

      console.error("Copy Error:", err);

      setError("Unable to copy URL. Please copy it manually.");

    }

  };

  // Remove selected file
  const removeFile = () => {

    setFile(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

  };

  // Reset component
  const resetUpload = () => {

    setFile(null);
    setUploadedData(null);
    setCopied(false);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

  };

  return (

    <div className="w-full max-w-xl space-y-5">

      {/* Heading */}

      <div>

        <h2 className="text-xl font-bold">
          AWS S3 File Upload
        </h2>

        <p className="text-sm text-muted-foreground">
          Select a file and upload it to AWS S3.
        </p>

      </div>

      {/* File Selection */}

      <div className="flex flex-wrap items-center gap-2">

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          hidden
          onChange={handleSelect}
          disabled={uploading}
        />

        <Button
          type="button"
          variant="outline"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >

          <Paperclip className="mr-2 h-4 w-4" />

          {file ? "Change File" : "Choose File"}

        </Button>

        {/* Selected File Details */}

        {file && (

          <>

            <span
              className="max-w-[180px] truncate text-sm text-muted-foreground"
              title={file.name}
            >
              {file.name}
            </span>

            <Button
              type="button"
              disabled={uploading}
              onClick={handleUpload}
            >

              {uploading ? (

                <Loader2 className="mr-2 h-4 w-4 animate-spin" />

              ) : (

                <Upload className="mr-2 h-4 w-4" />

              )}

              {uploading ? "Uploading..." : "Upload"}

            </Button>

            {!uploading && (

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={removeFile}
                aria-label="Remove selected file"
              >
                <X className="h-4 w-4" />
              </Button>

            )}

          </>

        )}

      </div>

      {/* Image Preview */}

      {preview && (

        <div className="rounded-lg border p-3 space-y-2">

          <p className="text-sm font-medium">
            Image Preview
          </p>

          <img
            src={preview}
            alt="Selected file preview"
            className="h-40 w-40 rounded-lg object-cover"
          />

        </div>

      )}

      {/* Selected File Information */}

      {file && (

        <div className="rounded-lg border p-3 space-y-2">

          <div className="flex items-center gap-2">

            <FileText className="h-4 w-4" />

            <span className="text-sm font-medium">
              File Details
            </span>

          </div>

          <p className="text-sm text-muted-foreground">
            Name: {file.name}
          </p>

          <p className="text-sm text-muted-foreground">
            Type: {file.type || "Unknown"}
          </p>

          <p className="text-sm text-muted-foreground">
            Size: {(file.size / 1024).toFixed(2)} KB
          </p>

        </div>

      )}

      {/* Upload Loading */}

      {uploading && (

        <div className="rounded-lg border p-4 text-center space-y-2">

          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />

          <p className="text-sm font-medium">
            Uploading your file...
          </p>

          <p className="text-xs text-muted-foreground">
            Please wait. Do not close this page.
          </p>

        </div>

      )}

      {/* Error Message */}

      {error && (

        <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>

      )}

      {/* Upload Success */}

      {uploadedData && (

        <div className="rounded-lg border p-4 space-y-4">

          {/* Success Message */}

          <div className="flex items-center gap-2 text-green-600">

            <CheckCircle className="h-5 w-5" />

            <span className="font-semibold">
              {uploadedData.message}
            </span>

          </div>

          {/* File Name */}

          <div className="space-y-1">

            <p className="text-sm font-medium">
              File Name
            </p>

            <p className="text-sm text-muted-foreground break-all">
              {uploadedData.file.fileName}
            </p>

          </div>

          {/* File Type */}

          <div className="space-y-1">

            <p className="text-sm font-medium">
              File Type
            </p>

            <p className="text-sm text-muted-foreground">
              {uploadedData.file.fileType}
            </p>

          </div>

          {/* File Size */}

          <div className="space-y-1">

            <p className="text-sm font-medium">
              File Size
            </p>

            <p className="text-sm text-muted-foreground">
              {(uploadedData.file.fileSize / 1024).toFixed(2)} KB
            </p>

          </div>

          {/* MongoDB ID */}

          <div className="space-y-1">

            <p className="text-sm font-medium">
              File ID
            </p>

            <p className="text-sm text-muted-foreground break-all">
              {uploadedData.file._id}
            </p>

          </div>

          {/* File URL */}

          <div className="space-y-2">

            <p className="text-sm font-medium">
              Uploaded File URL
            </p>

            <div className="flex gap-2">

              <input
                type="text"
                readOnly
                value={uploadedData.file.fileUrl}
                className="w-full min-w-0 rounded-md border bg-muted px-3 py-2 text-sm"
                onFocus={(e) => e.target.select()}
              />

              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={copyUrl}
                title="Copy URL"
              >

                {copied ? (

                  <CheckCircle className="h-4 w-4 text-green-600" />

                ) : (

                  <Copy className="h-4 w-4" />

                )}

              </Button>

            </div>

            <p className="text-xs text-green-600">
              {copied
                ? "URL copied successfully!"
                : "Click the copy icon to copy the URL."}
            </p>

          </div>

          {/* View Uploaded File */}

          <a
            href={uploadedData.file.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-600 underline"
          >

            <ExternalLink className="h-4 w-4" />

            View Uploaded File

          </a>

          {/* Upload Another File */}

          <div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={resetUpload}
            >

              <Upload className="mr-2 h-4 w-4" />

              Upload Another File

            </Button>

          </div>

        </div>

      )}

    </div>

  );

}