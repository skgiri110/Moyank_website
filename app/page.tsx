import { profile } from "../profile";

export default function Home() {
  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>{profile.name}</h1>
      <h2>{profile.title}</h2>
      <p>{profile.subtitle}</p>
      <p>
        <a href={profile.linkedin} target="_blank">LinkedIn</a> |{" "}
        <a href={profile.github} target="_blank">GitHub</a>
      </p>
    </main>
  );
}
