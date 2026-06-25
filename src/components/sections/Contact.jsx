import { useToast } from '../../context';

export default function Contact() {
  const showToast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Transmission Sent. Systems engaged.');
  };

  return (
    <section
      id="contact"
      className="py-32 lg:py-64 bg-black text-smoke px-6 lg:px-20 relative"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="w-full lg:w-1/2">
          <h2 className="text-[clamp(3rem,8vw,9rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-10">
            LET&rsquo;S BUILD
            <br />
            SOMETHING
            <br />
            <span className="text-outline-acid">IMPOSSIBLE</span>
          </h2>
          <p className="text-xl uppercase font-medium text-white/50 max-w-md">
            Drop the corporate speak. Tell us what you want to conquer and your
            budget. We&rsquo;ll handle the rest.
          </p>

          <div className="mt-20 flex flex-col gap-6 font-bold uppercase tracking-widest text-sm">
            <a
              href="#"
              className="hover:text-acid transition-colors w-fit"
            >
              HELLO@CREATIVEOPS.COM
            </a>
            <a
              href="#"
              className="hover:text-acid transition-colors w-fit"
            >
              +1 (800) IMPOSSIBLE
            </a>
            <div className="mt-8 text-white/30">
              LOS ANGELES &bull; LONDON &bull; TOKYO
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <form className="flex flex-col gap-12" onSubmit={handleSubmit}>
            <Field
              id="name"
              label="Project Name"
              placeholder="PROJECT NAME"
            />
            <Field
              id="budget"
              label="Budget Range"
              placeholder="BUDGET"
            />
            <div className="relative group cursor-hover-trigger mt-12">
              <button
                type="submit"
                className="w-full bg-acid text-deep text-3xl lg:text-5xl font-bold uppercase py-8 hover:bg-smoke transition-colors duration-500 tracking-tighter"
              >
                Start The Project
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, placeholder }) {
  return (
    <div className="relative group cursor-hover-trigger">
      <input
        type="text"
        id={id}
        required
        className="w-full bg-transparent border-b-2 border-white/20 text-2xl lg:text-4xl uppercase font-bold py-4 focus:outline-none focus:border-acid transition-colors peer placeholder-transparent"
        placeholder={placeholder}
      />
      <label
        htmlFor={id}
        className="absolute left-0 top-4 text-white/40 text-2xl lg:text-4xl uppercase font-bold transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-acid peer-valid:-top-6 peer-valid:text-sm peer-valid:text-acid cursor-text"
      >
        {label}
      </label>
    </div>
  );
}
