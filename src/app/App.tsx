import img1 from "../imports/1.jpg";
import img2 from "../imports/2.jpg";
import img3 from "../imports/3.jpg";
import img4 from "../imports/22.jpg";
import img5 from "../imports/6.jpg";
import img6 from "../imports/55.jpg";

export default function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-8"
      style={{
        background:
          "linear-gradient(135deg, #fce4ec 0%, #f3e5f5 25%, #e1f5fe 50%, #fff9c4 75%, #fce4ec 100%)",
      }}
    >
      <div
        className="relative max-w-2xl w-full bg-white rounded-3xl p-12 pb-16"
        style={{
          boxShadow:
            "0 20px 60px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.05)",
        }}
      >
        <div className="absolute top-8 right-8 text-4xl animate-pulse">
          {"\u2728"}
        </div>
        <div
          className="absolute top-16 left-12 text-3xl animate-bounce"
          style={{ animationDelay: "0.5s", animationDuration: "2s" }}
        >
          {"\uD83C\uDF38"}
        </div>
        <div
          className="absolute bottom-12 right-16 text-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        >
          {"\uD83D\uDCAB"}
        </div>
        <div
          className="absolute bottom-24 left-8 text-2xl animate-bounce"
          style={{ animationDelay: "1.5s", animationDuration: "2s" }}
        >
          {"\uD83C\uDF37"}
        </div>

        <div className="absolute top-32 right-24 text-xl opacity-60">
          {"\uD83D\uDC95"}
        </div>
        <div className="absolute bottom-32 left-20 text-xl opacity-60">
          {"\uD83D\uDC96"}
        </div>

        <div className="absolute top-24 left-32 h-3 w-3 rounded-full bg-pink-200 opacity-40"></div>
        <div className="absolute bottom-20 right-32 h-4 w-4 rounded-full bg-purple-200 opacity-40"></div>
        <div className="absolute top-40 right-40 h-2 w-2 rounded-full bg-blue-200 opacity-40"></div>

        <div className="mb-10 text-center">
          <h1
            className="mb-2 text-5xl"
            style={{
              fontFamily: '"Comic Sans MS", "Quicksand", "Comfortaa", sans-serif',
              color: "#e91e63",
              fontWeight: "600",
            }}
          >
            Farewell {"\uD83D\uDC95"}
          </h1>
          <div className="mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 opacity-60"></div>
        </div>

        <div
          className="space-y-4 leading-relaxed"
          style={{
            fontFamily: '"Segoe UI", "Helvetica Neue", sans-serif',
            color: "#4a4a4a",
            fontSize: "1.05rem",
            lineHeight: "1.8",
          }}
        >
          <p>
            <strong style={{ color: "#d81b60" }}>
              Dear Solindaa {"\uD83D\uDC95"}
            </strong>
          </p>

          <p>
            It&apos;s honestly hard to find the right words to say goodbye to
            someone who has become such a special part of our everyday lives{" "}
            {"\uD83E\uDD7A"}
          </p>

          <p>
            You&apos;ve been so much more than just a teammate {"\u2014"} you&apos;ve
            been a true friend, someone we trust, and the person we could always
            count on when things got tough {"\u2728"}
          </p>

          <p>
            Your kindness and the way you genuinely care about everyone brought
            such a warm and beautiful energy here {"\uD83C\uDF38"} It
            won&apos;t feel the same without you around.
          </p>

          <p>
            Even though it&apos;s hard to let you go, we&apos;re so proud of you
            for taking this new step and following your dreams {"\uD83D\uDCAB"}
          </p>

          <p>
            Thank you for all the memories {"\u2014"} the late nights, the
            laughter, and just being your amazing self {"\uD83D\uDC96"}
          </p>

          <p>
            We&apos;ll be cheering for you always, and no matter where you go,
            you&apos;ll forever have a place in our hearts {"\uD83C\uDF37"}
          </p>

          <p>
            <strong style={{ color: "#8e24aa" }}>
              Go shine and show the world how incredible you are! {"\u2728"}
              {"\uD83D\uDC95"}
            </strong>
          </p>
        </div>

        <div className="mt-12 border-t border-pink-100 pt-8 text-center">
          <p
            className="italic opacity-70"
            style={{
              fontFamily: '"Segoe UI", "Helvetica Neue", sans-serif',
              color: "#7b7b7b",
              fontSize: "0.95rem",
            }}
          >
            With love and best wishes, always {"\uD83D\uDC90"}
          </p>
        </div>

        <div className="mt-10">
          <style>{`
            @keyframes shake {
              0%, 100% {
                transform: rotate(-2deg);
              }
              50% {
                transform: rotate(2deg);
              }
            }

            .photo-frame:hover {
              animation: shake 0.3s ease-in-out infinite;
            }
          `}</style>

          <div className="flex flex-wrap justify-center gap-4">
            {[img1, img2, img3, img4, img5, img6].map((img, index) => (
              <div
                key={index}
                className="photo-frame bg-white p-3 pb-8 shadow-lg transition-all duration-300 hover:scale-105"
                style={{
                  borderRadius: "8px",
                  transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)`,
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                }}
              >
                <img
                  src={img}
                  alt={`Memory ${index + 1}`}
                  className="h-32 w-32 object-cover"
                  style={{ borderRadius: "4px" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
