import { dummyData } from "./data";

export function generateMessage() {
  const index = Math.floor(Math.random() * dummyData.length);
  const id = Math.random().toString(16).slice(2);

  return {
    id: id,
    title: dummyData[index].title,
    subtitle: dummyData[index].subtitle,
  };
}
