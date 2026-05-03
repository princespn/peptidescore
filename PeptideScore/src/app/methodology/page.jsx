import NavigationBanner from "@/components/layout/NavigationBanner";
import FooterTop from "@/components/ui/FooterTop";
export default function TestingMethodologyPage() {
  return (
    <>
     <div className="max-w-7xl mx-auto ">
      <NavigationBanner
        subtitle="PeptideScore Methodology"
        title="Testing peptides and scoring vendors for safer choices"
        description="Transparent by design, the PeptideScore methodology cross-references multiple lab tests to produce clear ratings, empowering the public to make more informed decisions."
        layout="vertical"
        isLargeTitle={true}
      />
      </div>
      <section className="w-full bg-white py-12 md:py-16 lg:pb-10 lg:pt-0">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-1/2">
            PeptideScore is dedicated to making sovereign health safer by providing
            independent testing of peptides, nootropics, steroids, and other
            health and wellness compounds. We help buyers confirm the safety and
            quality of products they've sourced through transparent testing.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[60%]">
            Our methodology is designed to provide an up-to-date view of the{" "}
            <br />
            safety of the products and vendors currently available on the
            market, constantly evolving to ensure our published ratings are easy
            to understand and an accurate picture of the risk the public is
            exposed to.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[60%]">
            Individual product samples (typically vials of lyophilized peptide
            powder) are sent to commercial labs for testing. Purity and quantity
            metrics and batch identification details are used to{" "}
            <b>score the tests</b>. We then use these scores to calculate a{" "}
            <b>Peptide Score Rating</b> for each product/vendor pair.
          </p>
          <h2>Samples Collection</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[60%]">
            PeptideScore sources samples directly from vendors, across a selection
            of products, to ensure authenticity and proper chain of custody.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[60%]">
            We are also developing the capability to allow the public to mail in
            their own samples for testing. This feature enables individuals to
            verify the safety of products they've already purchased.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[60%]">
            Once collected by PeptideScore, the samples are sent for testing to
            trusted third-party labs.
          </p>
          <h2 className="text-2xl font-bold mb-4">Samples Testing</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            PeptideScore requests High Performance Liquid Chromatography (HPLC) as
            the primary analytical method for all samples, to measure:
          </p>
          <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-4 w-[70%] space-y-4">
            <li>
              <span className="font-bold text-black">Purity:</span> presence of
              the expected compound, and quantification of any contaminants or
              unexpected substances. 100% is ideal, and 98% is widely considered
              the minimum acceptable purity.
            </li>
            <li>
              <span className="font-bold text-black">Quantity:</span> actual
              amount of compound present in the container compared to the
              vendor's claim, expressed in % of divergence of the tested value
              vs. the claim. +/-5% is considered good.
            </li>
          </ul>

          <h2 className="text-2xl font-bold mb-4 mt-8">
            Vendor Claims (Quantity)
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            PeptideScore attempts to document vendor claims about quantity:
          </p>
          <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed mb-6 w-[70%] space-y-2">
            <li>
              <span className="font-bold text-black">Label claim:</span> stated
              quantity printed on the product container itself, available for
              all samples.
            </li>
            <li>
              <span className="font-bold text-black">Batch claim:</span>{" "}
              generally available batch claims about actual filled quantity,
              specific to the{" "}
              <span className="font-bold text-black">identified batch</span> to
              which this sample belongs, sometimes communicated by the vendor
              on:
              <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                <li>product listing on the vendor's web site</li>
                <li>order confirmation emails</li>
                <li>shipment contents and packaging</li>
                <li>information printed on the vial itself</li>
              </ul>
            </li>
          </ul>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            <span className="font-bold text-black">
              Full and accurate information printed on the container itself
            </span>{" "}
            is ideal, readily available at the time of usage. Separate systems
            such as product details found on or at checkout, or destructible,
            some vendors make commendable efforts to display batch claims very
            clearly during purchase, but showing claims only on the web site or
            in order confirmation emails is not recommended.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            While vendor testing certificates are taken into account to
            understand batch claims, they are not scored as part of the tests
            listed for a vendor and product, and do not contribute to PeptideScore
            Ratings.
          </p>

          <h2 className="text-2xl font-bold mb-4">Calculating Test Scores</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6 w-[70%]">
            Each tested sample receives a score between 0 (completely failed)
            and 10 (perfect), based on three components:
          </p>

          <h3 className="text-xl font-bold mb-4">
            1. Purity Component (0-4 points)
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            The purity score is calculated using a sliding scale based on
            precise purity percentages:
          </p>

          <div className="mb-6 w-[70%]">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    PURITY THRESHOLD
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    POINTS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-green-200 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      ≥99.9%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium">
                      99.5%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">3 to 4</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-sm font-medium">
                      99.0%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">2 to 3</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-orange-100 text-orange-700 px-2 py-1 rounded text-sm font-medium">
                      98.0%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">1 to 2</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">
                      below 98%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">0 to 1</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            For purity values between thresholds, the component is interpolated
            linearly. For example, a purity of 99.25% would receive a purity
            component of 2.5 points.
          </p>

          <h3 className="text-xl font-bold mb-4">
            2. Quantity Accuracy Component (0-4 points)
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            The quantity accuracy component is based on the absolute divergence
            from the claimed amount:
          </p>

          <div className="mb-6 w-[70%]">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    QUANTITY DIVERGENCE THRESHOLD
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    POINTS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-green-200 text-green-800 px-2 py-1 rounded text-sm font-medium">
                      ≤±5%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium">
                      ±7-8%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">3 to 4</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-sm font-medium">
                      ±9-12%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">2 to 3</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-orange-100 text-orange-700 px-2 py-1 rounded text-sm font-medium">
                      ±13-20%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">1 to 2</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <span className="inline-block bg-red-100 text-red-700 px-2 py-1 rounded text-sm font-medium">
                      above ±/-20%
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">0 to 1</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            For divergence values between thresholds, the score is interpolated
            linearly. For example, a divergence of 10% would receive a quantity
            accuracy component of 2.5 points.
          </p>

          <h3 className="text-xl font-bold mb-4">
            3. Batch Information Component (0-2 points)
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            This component evaluates the presence and quality of batch
            identification information, and if present, the way in which batch
            claims are presented.
          </p>

          <div className="mb-6 w-[70%]">
            <p className="text-lg font-bold text-black mb-3">
              If only a label claim is present
            </p>
            <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed ml-6 space-y-2">
              <li>
                <span className="font-bold text-black">2 points</span> if the
                batch identifier is affixed on the product container (i.e.
                printed on the label)
              </li>
              <li>
                <span className="font-bold text-black">1 point</span> if the
                batch identifier is provided on a separate support alongside the
                container (i.e. product details cards inside the shipment)
              </li>
              <li>
                <span className="font-bold text-black">no points</span> if the
                batch identifier is only communicated on the web site at the
                time of purchase, or no batch identifier is present at all
              </li>
            </ul>
          </div>

          <div className="mb-8 w-[70%]">
            <p className="text-lg font-bold text-black mb-3">
              If both a label and package claim are present
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-3">
              The total of:
            </p>
            <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed ml-6 space-y-2">
              <li>
                Batch identifier:
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                  <li>
                    <span className="font-bold text-black">1 point</span> if the
                    batch identifier is affixed on the product container (i.e.
                    printed on the label)
                  </li>
                  <li>
                    <span className="font-bold text-black">0.5 points</span> if
                    the batch identifier is provided on a separate support
                    alongside the container (i.e. product details cards inside
                    the shipment)
                  </li>
                  <li>
                    <span className="font-bold text-black">0 points</span> if
                    the batch identifier is only communicated on the web site at
                    the time of purchase, or no batch identifier is present at
                    all
                  </li>
                </ul>
              </li>
              <li>
                Batch claim communication:
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1">
                  <li>
                    <span className="font-bold text-black">1 point</span> if the
                    batch claim is affixed on the product container (i.e.
                    printed on the label)
                  </li>
                  <li>
                    <span className="font-bold text-black">0.5 points</span> if
                    the batch claim is provided on a separate support alongside
                    the container (i.e. product details cards inside the
                    shipment)
                  </li>
                  <li>
                    <span className="font-bold text-black">no points</span> if
                    the batch claim is only communicated on the web site at the
                    time of purchase
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <h2 className="text-2xl font-bold mb-4">Test Scores Updates</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            Generally, test scores are not expected to change once issued.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            However, PeptideScore actively pursues improvements to our methodology,
            and when such evolutions take place, we will re-evaluate test scores
            to ensure they remain accurate. Changes in test scores will be made
            public on this page.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            Also, if an error is detected, we will recalculate the test score
            and issue a correction notice.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            Calculating Peptide Score Ratings
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            The rating system uses three key metrics derived from the test
            scores for this product/vendor pair:
          </p>
          <ol className="list-decimal list-inside text-lg text-gray-700 leading-relaxed mb-6 w-[70%] space-y-2">
            <li>
              The <span className="font-bold text-black">average score</span>
            </li>
            <li>
              The <span className="font-bold text-black">minimum score</span>
            </li>
            <li>
              The <span className="font-bold text-black">number of tests</span>{" "}
              conducted
            </li>
          </ol>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            Each rating level has thresholds for each of these three metrics. A
            product/vendor pair must meet or exceed ALL three thresholds to
            qualify for a particular rating.
          </p>

          <div className="mb-8 w-[70%]">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    RATING
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    AVG
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    MIN
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-bold">
                    TESTS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-green-600 text-white font-bold text-sm rounded-full mr-3">
                        A
                      </span>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        GREAT
                      </span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    7
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    6
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    2
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-green-500 text-white font-bold text-sm rounded-full mr-3">
                        B
                      </span>
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        GOOD
                      </span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    6
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    5
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    2
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-yellow-500 text-white font-bold text-sm rounded-full mr-3">
                        C
                      </span>
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        OKAY
                      </span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    5
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    4
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    2
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-orange-500 text-white font-bold text-sm rounded-full mr-3">
                        D
                      </span>
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        POOR
                      </span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    4
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    3
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    2
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-red-500 text-white font-bold text-sm rounded-full mr-3">
                        F
                      </span>
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        BAD
                      </span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    0
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    0
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    2
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            For 6 tests or below, the vendor/product rating will be marked as
            "tentative", showing PeptideScore has a lower confidence, to acknowledge
            that just a few more results might affect it significantly.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            Below 2 tests, the vendor/product pair will be issued an X - Unrated
            rating.
          </p>

          <h2 className="text-2xl font-bold mb-4">Rating Updates</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            Peptide Score Ratings are automatically recalculated and updated whenever
            new test results are received for a particular product/vendor pair.
            This ensures that ratings reflect the most current information
            available.
          </p>

          <h2 className="text-2xl font-bold mb-4">
            Our Commitment to Safety and Transparency
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            PeptideScore is committed to complete transparency in our testing
            process and scoring and rating methodology. We publish all test
            results, to provide the public with comprehensive information for
            making informed purchasing decisions.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4 w-[70%]">
            We will continue to improve this methodology, to provide the most
            accurate and actionable view of the safety of the products we test.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-8 w-[70%]">
            For questions about our methodology or to suggest improvements,
            please contact our testing team.
          </p>

          <div className="border-t border-gray-300 pt-6 mt-12">
            <p className="text-sm text-gray-500 leading-relaxed w-[70%]">
              <span className="font-medium">Last updated:</span> 9 May 2025:
              clarified our policy on data changes and the evolution of the
              methodology. 30 April 2025: fixed typo in purity component example
              rating. 21 March 2025: adjusted minimum test score from 5 to 6 for
              a rating of A.
            </p>
          </div>
        </div>
      </section>
      
      <FooterTop/>
    </>
  );
}
