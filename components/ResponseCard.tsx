type ResponseCardProps = {
  response: string;
  error: string | null;
};

export default function ResponseCard({ response, error }: ResponseCardProps) {
  if (!response && !error) return null;

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">Response</h2>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <div className="whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-800">
          {response}
        </div>
      )}
    </section>
  );
}