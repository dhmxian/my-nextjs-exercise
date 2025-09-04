"use client";

const TitleList = ({ titles }: { titles: string[] }) => {
  return (
    <div>
      {titles.map((title) => (
        <div key={title}>
          <h2>{title}</h2>
        </div>
      ))}
    </div>
  );
};

export default TitleList;
