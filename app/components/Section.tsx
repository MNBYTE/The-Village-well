export default function Section({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-gray-600">{text}</p>
    </section>
  );
}
