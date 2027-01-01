import Layout from "@/components/Layout";

const NotFound = () => (
  <Layout>
    <section className="shell min-h-[60svh] pt-16 md:pt-28">
      <h1 className="text-display font-bold">This page does not exist</h1>
      <p className="mt-5 max-w-[40ch] text-lead text-soft">The address may be old or mistyped. All the work is on the home page.</p>
      <a href="/#work" className="button mt-8">See the work</a>
    </section>
  </Layout>
);

export default NotFound;
