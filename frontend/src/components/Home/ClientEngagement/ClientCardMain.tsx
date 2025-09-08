import SingleClientCard, { ClientCardProps } from "./SingleClientCard";

export default function ClientCardMain(props: ClientCardProps) {
  const status = props.status || "Routine";

  return <SingleClientCard {...props} status={status} />;
}
