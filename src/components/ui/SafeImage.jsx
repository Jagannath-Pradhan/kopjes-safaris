"use client";

import Image from "next/image";
import { useState } from "react";

export default function SafeImage(props) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image {...props} onError={() => setFailed(true)} />;
}
