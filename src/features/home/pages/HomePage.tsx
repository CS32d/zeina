import { motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="flex min-h-dvh items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <CircleCheck
          className="size-16 text-green-500"
          aria-hidden="true"
        />

        <h1 className="text-4xl font-bold">
          Zeina Frontend
        </h1>

        <p className="text-gray-500">
          Project foundation is ready!
        </p>

        <Link
          to="/themes"
          className="rounded-lg bg-gray-900 px-6 py-3 text-white"
        >
          Test Navigation
        </Link>
      </motion.div>
    </section>
  );
}