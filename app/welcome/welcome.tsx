import instaGrizzle from "./instagrizzle.png";

export function Welcome() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4 flex-col">
      <div className="w-full">
        <h1 className="text-4xl font-bold mb-10">Welcome to...</h1>
      </div>
          <div className="">
            <img
              src={instaGrizzle}
              alt="insta"
              className="block w-full h-full object-contain"
            />
          </div>
    </main>
  );
}