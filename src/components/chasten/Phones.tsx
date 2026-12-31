"use client";

import { motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import home from "../../../public/chasten/home.webp";
import reader from "../../../public/chasten/reader.webp";
import study from "../../../public/chasten/study.webp";

/** Two phones are dealt from behind the first, once, when it comes into view. */
export function Phones() {
  return (
    <motion.div
      initial="stacked"
      whileInView="dealt"
      viewport={{ once: true, amount: 0.5 }}
      className="relative mx-auto h-[25rem] w-full md:h-[33rem]"
    >
      <Phone
        src={reader}
        alt="John 15 open in the Chasten reader, with a verse highlighted"
        side={-1}
      />
      <Phone
        src={study}
        alt="A Bible question answered in Chasten, with the passages it rests on"
        side={1}
      />
      <Phone
        src={home}
        alt="The Chasten home screen, showing the verse of the day"
        side={0}
      />
    </motion.div>
  );
}

interface PhoneProps {
  src: StaticImageData;
  alt: string;
  /** Where it lands: left, middle or right. */
  side: -1 | 0 | 1;
}

function Phone({ src, alt, side }: PhoneProps) {
  const scale = side ? 0.9 : 1;

  return (
    <div className="absolute inset-y-0 left-1/2 aspect-[1320/2868] -translate-x-1/2">
      <motion.div
        variants={{
          stacked: { x: "0%", rotate: 0, scale },
          dealt: { x: `${side * 58}%`, rotate: side * 7, scale },
        }}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.15, 1] }}
        className="h-full rounded-[14%/6.6%] bg-zinc-800 p-[2.4%]"
      >
        <Image
          src={src}
          alt={alt}
          sizes="290px"
          className="h-full w-full rounded-[12%/5.6%] object-cover"
        />
      </motion.div>
    </div>
  );
}
