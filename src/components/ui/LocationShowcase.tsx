import type { ProgramLocation } from "@/data";
import styles from "./LocationShowcase.module.css";

type LocationShowcaseProps = {
  locations: ProgramLocation[];
};

const LocationShowcase = ({ locations }: LocationShowcaseProps) => {
  return (
    <div className={styles.grid}>
      {locations.map((location) => (
        <article key={location.country} className={styles.card}>
          <div>
            <h3 className={styles.country}>{location.country}</h3>
            <p className={styles.regionalLead}>Regional lead: {location.regionalLead}</p>
          </div>
          <div className={styles.stateList}>
            {location.states.map((state) => (
              <div key={`${location.country}-${state.name}`} className={styles.stateItem}>
                <span className={styles.stateName}>{state.name}</span>
                <span className={styles.cities}>Cities: {state.cities.join(", ")}</span>
                <span className={styles.focusAreas}>Focus areas: {state.focusAreas.join(", ")}</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};

export default LocationShowcase;
