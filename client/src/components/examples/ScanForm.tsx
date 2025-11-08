import ScanForm from "../ScanForm";

export default function ScanFormExample() {
  return (
    <div className="max-w-2xl p-6">
      <ScanForm
        onScan={(email) => console.log("Scanning:", email)}
        isLoading={false}
      />
    </div>
  );
}
