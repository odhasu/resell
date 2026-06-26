export default function Footer() {
  return (
    <footer style={{ padding: "32px 0" }}>
      <div className="container-site">
        <p style={{
          fontSize: "10.88px", lineHeight: "19.04px", color: "rgb(46,46,46)",
          fontFamily: "Didot, Bodoni 72, Hoefler Text, Palatino Linotype, Palatino, Georgia, serif"
        }}>
          <strong style={{ fontWeight: 700, color: "rgb(46,46,46)" }}>
            INCOME DISCLAIMER:
          </strong>
          {" "}The results and testimonials shared on this page are not typical and represent exceptional outcomes. Individual results will vary significantly based on effort, dedication, skill level, market conditions, and numerous other factors outside of our control. There is no guarantee that you will earn any money using the techniques and strategies presented in this course. The average purchaser of educational products sees little to no results. Any income claims or earnings examples are provided for illustrative purposes only and should not be interpreted as a promise or guarantee of your personal earnings. Reselling involves financial risk, and you may lose money. By purchasing, you acknowledge that you are solely responsible for your results and that we make no guarantees regarding your success or income.
        </p>
      </div>
    </footer>
  );
}
