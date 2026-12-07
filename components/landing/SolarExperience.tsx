"use client";

import { useState } from "react";
import SystemPicker from "@/components/solar/SystemPicker";
import SolarConfigurator from "@/components/solar/SolarConfigurator";
import { getDefaultProfileId } from "@/lib/solar";

export default function SolarExperience() {
  const [selection, setSelection] = useState({
    profileId: getDefaultProfileId("house"),
    zoneId: "caracas",
  });

  function openConfigurator(profileId: string, zoneId: string) {
    setSelection({ profileId, zoneId });
    window.setTimeout(() => {
      document.getElementById("cotizador")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  return (
    <>
      <SystemPicker onOpen={openConfigurator} />
      <SolarConfigurator
        initialProfileId={selection.profileId}
        initialZoneId={selection.zoneId}
      />
    </>
  );
}
