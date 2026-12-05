import { InterestPage } from "../interest-page";
import { interests } from "../interests";

const interest = interests[0];

export const metadata = { title: interest.title, description: interest.question };

export default function Page() {
  return <InterestPage interest={interest} />;
}
