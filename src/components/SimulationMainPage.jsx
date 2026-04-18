import React, { useState } from "react";
import SimulationDetailModal from "./SimulationDetailModal";

function SimulationApp() {
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [runCount, setRunCount] = useState(15);
  const [indicesToExcludeNumber, setIndicesToExcludeNumber] = useState(1);
  const [indicesToHalfNumber, setIndicesToHalfNumber] = useState(1);
  const [firstAnswerLimit, setFirstAnswerLimit] = useState(7);
  const [secondAnswerLimit, setSecondAnswerLimit] = useState(6);
  const [thirdAnswerLimit, setThirdAnswerLimit] = useState(5);
  const [fourthAnswerLimit, setFourthAnswerLimit] = useState(8);
  const [fifthAnswerLimit, setFifthAnswerLimit] = useState(6);
  const [sixthAnswerLimit, setSixthAnswerLimit] = useState(4);
  const [outOfSeven, setOutOfSeven] = useState(7);
  const [outOfSix, setOutOfSix] = useState(6);
  const [outOfFive, setOutOfFive] = useState(4);
  const [outOfEight, setOutOfEight] = useState(4);
  const [outOfSixSecond, setOutOfSixSecond] = useState(3);
  const [outOfFour, setOutOfFour] = useState(1);
  const [totalScenarioCond, setTotalScenarioCond] = useState(false);
  const [fiftyCent, setFiftyCent] = useState(0.5);
  const [oneDollar, setOneDollar] = useState(1);
  const [twoDollar, setTwoDollar] = useState(2);
  const [threeDollar, setThreeDollar] = useState(3);
  const [fourDollar, setFourDollar] = useState(4);
  const [eightDollar, setEightDollar] = useState(8);
  const [elevenDollar, setElevenDollar] = useState(11);
  const [fourteenDollar, setFourteenDollar] = useState(14);
  const [selectedLogDetail, setSelectedLogDetail] = useState(null);
  const [detailedResults, setDetailedResults] = useState([]);
  const [lifelineCostMiddleRound, setLifelineCostMiddleRound] = useState(25);
  const [lifelineCost, setLifelineCost] = useState(10);
  const [excludedEpisodes, setExcludedEpisodes] = useState([]);
  const [halvedEpisodes, setHalvedEpisodes] = useState([]);
  const [extraTimeCount, setExtraTimeCount] = useState(5);

  function roundToNearestHundreds(value) {
    return value - (value % 1000);
  }

  function applyStandardGeneralAdjust() {
    setRunCount(15);
    setIndicesToExcludeNumber(1);
    setIndicesToHalfNumber(1);
    setLifelineCost(10);
    setLifelineCostMiddleRound(25);
    setExtraTimeCount(5);

    setTotalScenarioCond(false);
  }

  function applyStandardScoreGuesses() {
    setOutOfSeven(7);
    setOutOfSix(6);
    setOutOfFive(4);
    setOutOfEight(4);
    setOutOfSixSecond(3);
    setOutOfFour(1);

    setFirstAnswerLimit(7);
    setSecondAnswerLimit(6);
    setThirdAnswerLimit(5);
    setFourthAnswerLimit(8);
    setFifthAnswerLimit(6);
    setSixthAnswerLimit(4);
  }

  function applyStandardStartAmount() {
    setFiftyCent(0.5);
    setOneDollar(1);
    setTwoDollar(2);
    setThreeDollar(3);
    setFourDollar(4);
    setEightDollar(8);
    setElevenDollar(11);
    setFourteenDollar(14);
  }

  function calcMaxAmounts(startAmountParam) {
    const rangesAbsolute = [
      [7, 7],
      [6, 6],
      [5, 5],
      [8, 8],
      [6, 6],
      [4, 4],
    ];

    const answersOriginal = rangesAbsolute.map(
      ([min, max]) => Math.floor(Math.random() * (max - min + 1)) + min,
    );

    let resultAbsolute = startAmountParam;

    const maxAmountList = [];

    answersOriginal.forEach((multiplier) => {
      resultAbsolute *= multiplier;
      maxAmountList.push(resultAbsolute);
    });

    const doubledLast = resultAbsolute * 2;
    maxAmountList.push(doubledLast);

    return maxAmountList;
  }

  const runSimulation = (runCount = 15) => {
    const results = [];
    const maxResults = [];
    const resultsNoReduction = [];
    const startAmountNumbersList = [];
    const outputLogs = [];
    const detailedList = [];
    const excludedEpisodes = [];
    let halvedEpisodes = [];

    const totalAdjustmentCount = indicesToExcludeNumber + indicesToHalfNumber;
    if (totalAdjustmentCount > runCount) {
      setTotalScenarioCond(true);
      return;
    } else {
      setTotalScenarioCond(false);
    }

    function multiplySequence() {
      const startAmountNumbers = [
        threeDollar,
        fourDollar,
        eightDollar,
        elevenDollar,
        fourteenDollar,
      ];
      const startAmount =
        startAmountNumbers[
          Math.floor(Math.random() * startAmountNumbers.length)
        ];
      startAmountNumbersList.push(startAmount);

      const rangesAbsolute = [
        [firstAnswerLimit, firstAnswerLimit],
        [secondAnswerLimit, secondAnswerLimit],
        [thirdAnswerLimit, thirdAnswerLimit],
        [fourthAnswerLimit, fourthAnswerLimit],
        [fifthAnswerLimit, fifthAnswerLimit],
        [sixthAnswerLimit, sixthAnswerLimit],
      ];
      const ranges = [
        [outOfSeven, firstAnswerLimit],
        [outOfSix, secondAnswerLimit],
        [outOfFive, thirdAnswerLimit],
        [outOfEight, fourthAnswerLimit],
        [outOfSixSecond, fifthAnswerLimit],
        [outOfFour, sixthAnswerLimit],
      ];

      const answers = ranges.map(
        ([min, max]) => Math.floor(Math.random() * (max - min + 1)) + min,
      );
      const answersOriginal = rangesAbsolute.map(
        ([min, max]) => Math.floor(Math.random() * (max - min + 1)) + min,
      );

      let lifelineAzalanOdul = startAmount;
      let resultAbsolute = startAmount;
      let lifelinesizOdul = startAmount;

      const tours = [];

      // Altın lifelinein uygulanacağı tur (ortadaki tur otomatik seçilir)
      const middleRoundIndex = Math.floor(answers.length / 3);

      answers.forEach((multiplier, index) => {
        const orjinalSonuc = answersOriginal[index];

        // önce doğru sayısı çarpanı
        lifelineAzalanOdul *= multiplier;

        // // sonra lifeline kesintisi
        // const reductionRate =
        //   index === middleRoundIndex
        //     ? lifelineCostMiddleRound // altın lifeline (tek tur büyük kesinti)
        //     : lifelineCost; // normal lifeline

        const isLastRound = index === answers.length - 1;

        const reductionRate = isLastRound
          ? 0.000001
          : index === middleRoundIndex
            ? lifelineCostMiddleRound
            : lifelineCost;
        lifelineAzalanOdul *= 1 - reductionRate / 100;

        // diğer senaryolar
        lifelinesizOdul *= multiplier;
        resultAbsolute *= orjinalSonuc;

        tours.push({
          round: index + 1,
          realAnswerCount: multiplier,
          questionCount: orjinalSonuc,
          afterTakeLifeline: lifelineAzalanOdul,
          afterNoLifeline: lifelinesizOdul,
          perfectScenario: resultAbsolute,
        });
      });
      resultAbsolute = answersOriginal.reduce(
        (acc, val) => acc * val,
        startAmount,
      );

      return {
        lifelineCostMiddleRound: lifelineCostMiddleRound,
        lifelineCost: lifelineCost,
        extraTime: extraTimeCount,
        lifelineAzalanOdul: lifelineAzalanOdul * 2 * (1 - extraTimeCount / 100),
        lifelinesizOdul: lifelinesizOdul * 2,
        max: resultAbsolute * 2,
        start: startAmount,
        answers,
        answersOriginal,
        tours,
      };
    }

    function sumHalvesOfFormattedNumbers(arr) {
      return arr.reduce((sum, str) => {
        // Formatlı sayıyı normal sayıya çevir
        const num = Number(str.replace(/\./g, "").replace(",", "."));

        // Yarısını al ve topla
        return sum + num / 2;
      }, 0);
    }

    for (let i = 0; i < runCount; i++) {
      const data = multiplySequence();
      const { lifelineAzalanOdul, lifelinesizOdul, max, start } = data;
      results.push(lifelineAzalanOdul);
      resultsNoReduction.push(lifelinesizOdul);
      maxResults.push(max);

      detailedList.push({ ...data, episodeNo: i + 1 });

      outputLogs.push({
        episode: `Episode ${i + 1}`,
        lifelineAzalanOdulNotString: lifelineAzalanOdul.toLocaleString("tr-TR", {
          maximumFractionDigits: 0,
        }),
        lifelineAzalanOdulRaw: lifelineAzalanOdul,
        lifelineAzalanOdul:
          lifelineAzalanOdul.toLocaleString("tr-TR", {
            maximumFractionDigits: 0,
          }) + "$",
        lifelinesizOdulNotString: lifelinesizOdul.toLocaleString("tr-TR", {
          maximumFractionDigits: 0,
        }),
        lifelinesizOdul:
          lifelinesizOdul.toLocaleString("tr-TR", { maximumFractionDigits: 0 }) +
          "$",
        max: max.toLocaleString("tr-TR", { maximumFractionDigits: 0 }) + "$",
        start: start + "$",
        data: data
      });
    }

    const indicesToExclude = new Set();
    while (indicesToExclude.size < indicesToExcludeNumber) {
      indicesToExclude.add(Math.floor(Math.random() * runCount));
    }

    const indicesToHalf = new Set();
    while (indicesToHalf.size < indicesToHalfNumber) {
      const idx = Math.floor(Math.random() * runCount);
      if (!indicesToExclude.has(idx)) {
        indicesToHalf.add(idx);
      }
    }

    let adjustedSum = 0;
    let adjustedSumNoReduction = 0;

    results.forEach((val, i) => {
      const valNoRed = resultsNoReduction[i];

      if (indicesToExclude.has(i)) {
        adjustedSum += 0;
        adjustedSumNoReduction += 0;

        detailedList[i].adjustment = "excluded";
        outputLogs[i].adjustment = "excluded"; // 🔥 EKLE

        excludedEpisodes.push(
          val.toLocaleString("tr-TR", { maximumFractionDigits: 0 }),
        );
      } else if (indicesToHalf.has(i)) {
        adjustedSum += val / 2;
        adjustedSumNoReduction += valNoRed / 2;

        detailedList[i].adjustment = "halved";
        outputLogs[i].adjustment = "halved"; // 🔥 EKLE

        halvedEpisodes.push(
          val.toLocaleString("tr-TR", { maximumFractionDigits: 0 }),
        );
      } else {
        adjustedSum += val;
        adjustedSumNoReduction += valNoRed;

        detailedList[i].adjustment = "full";
        outputLogs[i].adjustment = "full"; // 🔥 EKLE
      }
    });

    setExcludedEpisodes(excludedEpisodes);
    setHalvedEpisodes(halvedEpisodes);

    halvedEpisodes = sumHalvesOfFormattedNumbers(halvedEpisodes);

    const adjustedAvg = adjustedSum / runCount;
    const adjustedAvgNoReduction =
      adjustedSumNoReduction / (runCount - indicesToExcludeNumber);
    const adjustedDifference = adjustedAvgNoReduction - adjustedAvg;

    const originalSum = results.reduce((a, b) => a + b, 0);
    const originalSumNoReduction = resultsNoReduction.reduce(
      (a, b) => a + b,
      0,
    );

    const originalAvg = originalSum / runCount;
    const originalAvgNoReduction = originalSumNoReduction / runCount;
    const originalDifference = originalAvgNoReduction - originalAvg;

    const adjustedDifferencePercent =
      (adjustedDifference / adjustedAvgNoReduction) * 100;
    const originalDifferencePercent =
      (originalDifference / originalAvgNoReduction) * 100;

    const summaryData = {
      original: {
        avgReduced: originalAvg,
        avgNoReduction: originalAvgNoReduction,
        difference: originalDifference,
        differencePercent: originalDifferencePercent,
      },
      adjusted: {
        avgReduced: adjustedAvg,
        avgNoReduction: adjustedAvgNoReduction,
        difference: adjustedDifference,
        differencePercent: adjustedDifferencePercent,
      },
    };

    setLogs(outputLogs);
    setSummary(summaryData);
    setDetailedResults(detailedList);
  };

  return (
    <div
      style={{ fontFamily: "monospace", padding: "0rem", textAlign: "left" }}
    >
      <h1>
        <b>
          <span style={{ color: "#dfddddff" }}>Cent to</span>{" "}
          <span style={{ color: "#F8AF03" }}>Million</span>
        </b>{" "}
        Simulation
      </h1>
      <hr />
      <p style={{ fontSize: "18px", marginBottom: "25px", marginTop: "40px" }}>
        This simulation automation, developed by Emirhan Akyol, the creator of the format, uses scenarios to approximate results by analyzing the competition's round flow, correct answer rates, lifeline usage, and financial decisions. After adjusting parameters related to rounds and budgets, the user can compare how different scenarios affect the competition outcome.
      </p>
      <p style={{ fontSize: "18px", marginBottom: "40px", marginTop: "0px" }}>
        The goal is to make the game's dynamics understandable and test how different settings affect the final outcome and winnings. To see the most frustrating scenario regarding the cost of prizes to the broadcaster, the maximum prize a contestant could normally win was used as a reference. Therefore, other scenarios are based on winning half of this normal maximum prize or having it eliminated altogether.
      </p>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              style={{ backgroundColor: "#242424", color: "#fff" }}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              General Settings
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show">
            <div
              className="accordion-body"
              style={{ paddingBottom: "10px", paddingTop: "18px" }}
            >
              <label htmlFor="runCountInput" style={{ marginRight: "0.5rem" }}>
                <p>Number of Episodes to be Simulated:</p>
              </label>
              <input
                id="runCountInput"
                type="number"
                value={runCount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= indicesToExcludeNumber + indicesToHalfNumber) {
                    setRunCount(Number(e.target.value));
                  }
                }}
                style={{
                  marginRight: "1rem",
                  width: "60px",
                  marginBottom: ".5rem",
                }}
              />
              <button
                type="button"
                className="btn btn-dark border border-light h-50 ms-5"
                onClick={() => applyStandardGeneralAdjust()}
              >
                Apply Default General Settings
              </button>
              <hr style={{ marginTop: "0px" }} />
              <span style={{ marginRight: "2.5rem" }}>
                <label
                  htmlFor="indicesToExcludeNumber"
                  style={{ marginRight: "0.5rem" }}
                >
                  <p>
                    Answering the "Double or Nothing" final question incorrectly (The contestant loses all the money):
                  </p>
                </label>
                <input
                  id="indicesToExcludeNumber"
                  type="number"
                  value={indicesToExcludeNumber}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 0 && val <= runCount - indicesToHalfNumber) {
                      // RTYU
                      setIndicesToExcludeNumber(Number(e.target.value));
                    }
                  }}
                  style={{
                    marginRight: "1rem",
                    width: "60px",
                    marginBottom: ".5rem",
                  }}
                />
              </span>
              <div style={{ fontSize: "13px", margin: "-8px 0 -5px 0px" }}>
                <b className=" text-decoration-underline">Note:</b> This parameter specifies how many episodes it will take for a scenario to occur where the finalist contestant risks losing all their money by failing to answer the "Double or Nothing" question correctly, thus losing everything.
              </div>
              <br />
              <span>
                <label
                  htmlFor="indicesToHalfNumber"
                  style={{ marginRight: "0.5rem" }}
                >
                  <p>
                    Bankruptcy, or Double the amount, or Take the money and walk away without seeing any final questions.:
                  </p>
                </label>
                <input
                  id="indicesToHalfNumber"
                  type="number"
                  value={indicesToHalfNumber}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 0 && val <= runCount - indicesToExcludeNumber) {
                      // RTYU
                      setIndicesToHalfNumber(Number(e.target.value));
                    }
                  }}
                  style={{
                    marginRight: "1rem",
                    width: "60px",
                    marginBottom: "1rem",
                  }}
                />
              </span>
              <div style={{ fontSize: "13px", margin: "-12px 0 20px 0px" }}>
                <b className=" text-decoration-underline">Note:</b> This parameter determines how many episodes will be shown for two scenarios: one where the finalist contestant, in an attempt to double their money, chooses to withdraw before the final question, "Double or Nothing," without risking losing all the money, and another where no contestant answers correctly in a round, leading to bankruptcy. We evaluate these two scenarios using the same parameter because in both scenarios, the impact of doubling the money in the final round is halved.
              </div>
              <div style={{ fontSize: "13px", margin: "8px 0 15px 0px" }}>
                <b className=" text-decoration-underline">Note:</b> The total number of episodes in which the scenarios of twice the number of episodes or no final questions being answered incorrectly and the bankruptcy or twice the number of episodes or no final questions being answered at all and the money being taken and withdrawn occur may be equal to, but cannot exceed, the total number of episodes to be simulated.
              </div>
              <hr style={{ marginTop: "0px" }} />
              <div>
                <label
                  htmlFor="indicesToHalfNumber"
                  style={{ marginRight: "0.5rem" }}
                >
                  <p>
                    The estimated number of extra time contestants can get by spending 1% of the pooled money.:
                  </p>
                </label>
                <input
                  id="indicesToHalfNumber"
                  type="number"
                  min={0}
                  max={100}
                  value={extraTimeCount}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 0 && val <= 100) {
                      setExtraTimeCount(val);
                    }
                  }}
                  style={{
                    marginRight: "1rem",
                    marginLeft: "0.2rem",
                    width: "60px",
                    marginBottom: "1rem",
                  }}
                />
                <span style={{ fontSize: "13px", marginLeft: "-8px" }}>
                  times
                </span>
              </div>
              <div>
                <label
                  htmlFor="indicesToHalfNumber"
                  style={{ marginRight: "0.5rem" }}
                >
                  <p>
                    Percentage payable for purchasing a wildcard at the end of each round (currently -
                    {lifelineCost.toLocaleString("tr-TR", {
                      maximumFractionDigits: 0,
                    })}%{" "}
                    ):
                  </p>
                </label>
                {/* <span>%</span> */}
                <input
                  id="indicesToHalfNumber"
                  type="number"
                  min={0}
                  max={100}
                  value={lifelineCost}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 1 && val <= 99) {
                      setLifelineCost(val);
                    }
                  }}
                  style={{
                    marginRight: "1rem",
                    marginLeft: "0.2rem",
                    width: "60px",
                    marginBottom: "1rem",
                  }}
                />
                <span style={{ fontSize: "13px", marginLeft: "-8px" }}>
                  [min:1 - max:99]
                </span>
              </div>

              <span style={{ marginBottom: "-2px" }}>
                <label
                  htmlFor="indicesToHalfNumber"
                  style={{ marginRight: "0.5rem", marginBottom: "-2px" }}
                >
                  <p>
                    The percentage share expected to be paid at auction for the golden lifeline. ( şuanda -
                    {lifelineCostMiddleRound.toLocaleString("tr-TR", {
                      maximumFractionDigits: 0,
                    })}%{" "}
                    ):
                  </p>
                </label>
                {/* <span>%</span> */}
                <input
                  id="indicesToHalfNumber"
                  type="number"
                  value={lifelineCostMiddleRound}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 1 && val <= 99) {
                      setLifelineCostMiddleRound(val);
                    }
                  }}
                  style={{
                    marginRight: "1rem",
                    marginLeft: "0.2rem",
                    width: "60px",
                    marginBottom: "1rem",
                  }}
                />
                <span style={{ fontSize: "13px", marginLeft: "-8px" }}>
                  [min:1 - max:99]
                </span>
              </span>
            </div>
            <div style={{ fontSize: "13px", margin: "-15px 0 25px 20px" }}>
              <b className=" text-decoration-underline">Note:</b> Although bids for the golden lifeline are placed based on the amount in the competition, we take it as a percentage to account for it in the simulation.
            </div>
            <div style={{ fontSize: "13px", margin: "-15px 0 25px 20px" }}>
              <b className=" text-decoration-underline">Note:</b> According to the format rules, contestants must bid between 0% and 50% of the pooled money for the golden lifeline.
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={{ backgroundColor: "#242424", color: "#fff" }}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Correct Answer Settings Per Round
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse">
            <div className="accordion-body">
              <p>
                Our assumptions about the number of correct answers contestants will give in each round. For example, the "4 out of 5" assumption means: out of a total of 5 questions, 4 will be answered correctly and 1 will be answered incorrectly.
              </p>
              <p>
                Here, considering the difficulty of the questions, we enter estimated numbers indicating how many questions contestants can answer correctly in a given round.
              </p>
              <p>
                <span className="fw-bold">Default Predictions:</span>{" "}
                <b>1.round</b>: 7q 7correct - <b>2.round:</b> 6q 6correct
                - <b>3.round:</b> 5q 4correct - <b>4.round:</b> 8q 4correct
               - <b>5.round:</b> 6q 3correct - <b>6.round:</b> 4q
                1correct
              </p>

              <div className="gap-3 mt-4">
                <span className="fw-bold">
                  Maximum Number of Correct Answers That Can Be Given According to Rounds:
                </span>{" "}
                <div>
                  <span className="me-3">
                    <span>
                      <label htmlFor="firstAnswerLimit">1. round:</label>{" "}
                      <input
                        id="firstAnswerLimit"
                        type="number"
                        value={firstAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfSeven) {
                            setFirstAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                  <span className="me-3">
                    <span>
                      <label htmlFor="secondAnswerLimit">2. round:</label>{" "}
                      <input
                        id="secondAnswerLimit"
                        type="number"
                        value={secondAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfSix) {
                            setSecondAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                  <span className="me-3">
                    <span>
                      <label htmlFor="thirdAnswerLimit">3. round:</label>{" "}
                      <input
                        id="thirdAnswerLimit"
                        type="number"
                        value={thirdAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfFive) {
                            setThirdAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                  <span className="me-3">
                    <span>
                      <label htmlFor="fourthAnswerLimit">4. round:</label>{" "}
                      <input
                        id="fourthAnswerLimit"
                        type="number"
                        value={fourthAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfEight) {
                            setFourthAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                  <span className="me-3">
                    <span>
                      <label htmlFor="fifthAnswerLimit">5. round:</label>{" "}
                      <input
                        id="fifthAnswerLimit"
                        type="number"
                        value={fifthAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfSixSecond) {
                            setFifthAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                  <span className="me-3">
                    <span>
                      <label htmlFor="sixthAnswerLimit">6. round:</label>{" "}
                      <input
                        id="sixthAnswerLimit"
                        type="number"
                        value={sixthAnswerLimit}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (val >= outOfFour) {
                            setSixthAnswerLimit(Number(e.target.value));
                          }
                        }}
                        style={{
                          width: "60px",
                          marginBottom: "2rem",
                        }}
                      />
                    </span>
                  </span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 1st</u>
                  </p>
                  <span>
                    <label htmlFor="outOfSeven">{firstAnswerLimit} out of </label>{" "}
                    <input
                      id="outOfSeven"
                      type="number"
                      value={outOfSeven}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= firstAnswerLimit) {
                          setOutOfSeven(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {firstAnswerLimit} - {outOfSeven}
                    </div>{" "}
                  </span>
                </span>
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 2nd</u>
                  </p>
                  <span>
                    <label htmlFor="outOfSix">{secondAnswerLimit} out of </label>{" "}
                    <input
                      id="outOfSix"
                      type="number"
                      value={outOfSix}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= secondAnswerLimit) {
                          setOutOfSix(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {secondAnswerLimit} - {outOfSix}
                    </div>{" "}
                  </span>
                </span>
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 3rd</u>
                  </p>
                  <span>
                    <label htmlFor="outOfFive">{thirdAnswerLimit} out of </label>{" "}
                    <input
                      id="outOfFive"
                      type="number"
                      value={outOfFive}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= thirdAnswerLimit) {
                          setOutOfFive(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {thirdAnswerLimit} - {outOfFive}
                    </div>{" "}
                  </span>
                </span>
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 4th</u>
                  </p>
                  <span>
                    <label htmlFor="outOfEight">{fourthAnswerLimit} out of </label>{" "}
                    <input
                      id="outOfEight"
                      type="number"
                      value={outOfEight}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= fourthAnswerLimit) {
                          setOutOfEight(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {fourthAnswerLimit} - {outOfEight}
                    </div>{" "}
                  </span>
                </span>
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 5th</u>
                  </p>
                  <span>
                    <label htmlFor="outOfSixSecond">
                      {fifthAnswerLimit} out of
                    </label>{" "}
                    <input
                      id="outOfSixSecond"
                      type="number"
                      value={outOfSixSecond}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= fifthAnswerLimit) {
                          setOutOfSixSecond(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {fifthAnswerLimit} - {outOfSixSecond}
                    </div>{" "}
                  </span>
                </span>
                <span className="me-3">
                  <p style={{ marginBottom: "10px" }}>
                    <u>end of round 6th</u>
                  </p>
                  <span>
                    <label htmlFor="outOfFour">{sixthAnswerLimit} out of </label>{" "}
                    <input
                      id="outOfFour"
                      type="number"
                      value={outOfFour}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0 && val <= sixthAnswerLimit) {
                          setOutOfFour(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "35px",
                        marginBottom: "2rem",
                      }}
                    />
                    <div style={{ marginTop: "-25px" }}>
                      between {sixthAnswerLimit} - {outOfFour}
                    </div>{" "}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn btn-dark border border-light h-50"
                  onClick={() => applyStandardScoreGuesses()}
                >
                  Apply Default Predictions
                </button>
              </div>
              <div style={{ fontSize: "13px", margin: "15px 0 5px 5px" }}>
                <b className=" text-decoration-underline">Note:</b> The ranges given for the rounds are used to determine a random number for that round while the simulation is running. For example, the default range for round 4 is '4-8', so the number of correct answers for round 4 in the simulation could be 4, 5, 6, 7, or 8. The upper limit cannot be changed, but the lower limit can be reduced to 0.
              </div>
              <div style={{ fontSize: "13px", margin: "15px 0 5px 5px" }}>
                <b className=" text-decoration-underline">Note:</b> The reason we give a lower limit is to make an assumption about the minimum number of correct answers contestants will give, and to obtain more realistic results, a lower limit means: "Contestants will answer at least this many questions correctly in this round."
              </div>
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={{ backgroundColor: "#242424", color: "#fff" }}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Initial Amount Settings
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse">
            <div className="accordion-body">
              <p>
                The prize starts at 50 cent at the beginning of the competition and can increase up to 14$ as you answer more questions correctly. This range can be changed, provided the first prize is below 1$, <b className="text-decoration-underline">BUT IT IS NOT RECOMMENDED</b>{" "} because the current range is the ideal range determined by a wide variety of combinations.
              </p>
              <p>
                We assume contestants will answer at least 3 questions correctly when determining their starting number, so the main range is 3-7 correct answers.
              </p>
              <p>Standard number range: 0.5, 1, 2, 3, 4, 8, 11, 14</p>
              <p>Main number range: 3, 4, 8, 11, 14</p>

              <div style={{ fontSize: "13px", margin: "45px 0 -25px 5px" }}>
                <b className=" text-decoration-underline">Note:</b> The amounts of money in this table are based on scenarios where contestants answer all questions correctly without using any lifelines.
              </div>
              <div className="mt-5 gap-3">
                <div className="d-flex justify-content-around align-items-end">
                  <span
                    className="fw-bold"
                    style={{ width: "135px", marginLeft: "-30px" }}
                  >
                    Initl Corrct Answr Number
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "-70px" }}>
                    Initl Amnt
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "-20px" }}>
                    1. round
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "-25px" }}>
                    2. round
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "-20px" }}>
                    3. round
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "-20px" }}>
                    4. round
                  </span>
                  <span className="fw-bold" style={{ marginLeft: "0px" }}>
                    5. round
                  </span>
                  <span className="fw-bold" style={{ marginRight: "-10px" }}>
                    6. round
                  </span>
                  <span className="fw-bold">Final Round</span>
                </div>

                <hr />
                <span className="d-flex justify-content-around">
                  <p>0 correct</p>
                  <span>
                    <input
                      type="number"
                      value={fiftyCent}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setFiftyCent(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(fiftyCent).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>1 correct</p>
                  <span>
                    <input
                      type="number"
                      value={oneDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setOneDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(oneDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>2 correct</p>
                  <span>
                    <input
                      type="number"
                      value={twoDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setTwoDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(twoDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr
                  className="border-dark border-3"
                  style={{ marginTop: "-15px" }}
                />
                <span className="d-flex justify-content-around">
                  <p>3 correct</p>
                  <span>
                    <input
                      type="number"
                      value={threeDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setThreeDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(threeDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>4 correct</p>
                  <span>
                    <input
                      type="number"
                      value={fourDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setFourDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(fourDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>5 correct</p>
                  <span>
                    <input
                      type="number"
                      value={eightDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setEightDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(eightDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>6 correct</p>
                  <span>
                    <input
                      type="number"
                      value={elevenDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setElevenDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(elevenDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <span className="d-flex justify-content-around">
                  <p>7 correct</p>
                  <span>
                    <input
                      type="number"
                      value={fourteenDollar}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (val >= 0) {
                          setFourteenDollar(Number(e.target.value));
                        }
                      }}
                      style={{
                        width: "60px",
                        marginBottom: "2rem",
                      }}
                    />
                    {" $ "}
                  </span>
                  {calcMaxAmounts(fourteenDollar).map((maxAmount, index) => (
                    <li key={index} style={{ listStyle: "none" }}>
                      {maxAmount.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}{" "}
                      $
                    </li>
                  ))}
                </span>
                <hr style={{ marginTop: "-15px" }} />
                <button
                  type="button"
                  className="btn btn-dark border border-light h-50"
                  onClick={() => applyStandardStartAmount()}
                >
                  Apply Default Number Range
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center">
        <button
          type="button"
          className="btn btn-dark border border-light my-4 h-50"
          onClick={() => runSimulation(runCount)}
        >
          Run the Simulation
        </button>
        {totalScenarioCond && (
          <p className="alert alert-danger ms-5 w-75 mt-3" role="alert">
            "İki Katı Ya da Hiç final sorusunun yanlış cevaplanması (
            {indicesToExcludeNumber})" ve "İflas veya İki Katı Ya da Hiç final
            sorusunu görmeden çekilme ({indicesToHalfNumber})" değerlerinin
            toplamı "Simüle Edilecek Bölüm Sayısı ({runCount})"ndan fazla
            olamaz!
          </p>
        )}
      </div>

      {logs.length > 0 && (
        <div
          style={{
            background: "#242424",
            padding: "15px",
            borderRadius: "4px",
            border: "1px solid #555",
            marginBottom: "0.5rem",
            fontWeight: "bold",
            color: "white",
            display: "flex",
            flexDirection: "column",
            fontSize: "14px",
          }}
        >
          <span>
            <div style={{ color: "#d3fcee" }}>
              <span style={{ color: "#00FFAA" }}>GREEN: </span>In a scenario where contestants receive a lifeline in each round, answer some questions correctly and some incorrectly, and also answer the "Double or Nothing" final question correctly, the finalist contestant would win the prize. This is the scenario we are assuming will occur.
            </div>
            {/* <br /> */}
            <div style={{ color: "#fdf6d4" }} className="my-3">
              <span style={{ color: "#FFD700" }}>YELLOW: </span>In a scenario where no contestant uses a lifeline, they answer some questions correctly and some incorrectly, and the final question, "Double or Nothing," is also answered correctly, the finalist contestant will win the prize.
            </div>
            {/* <br /> */}
            <div style={{ color: "#fdd5d5" }} className="my-3">
              <span style={{ color: "#FF6666" }}>RED: </span> In a scenario where no contestant uses a lifeline, every contestant answers every question correctly, and the "Double or Nothing" final question is also answered correctly, the finalist contestant will win this prize. Based on the starting amount determined at the beginning of the episode, this is the maximum prize that can be won in that episode.
            </div>
            {/* <br /> */}
            <div style={{ color: "#d2e7fc" }} className="my-3">
              <span style={{ color: "#66B2FF" }}>BLUE: </span> The starting amount determined at the beginning of the section.
            </div>
            <span>
              <i
                style={{
                  cursor: "pointer",
                }}
                className="fa-solid fa-circle-info"
                data-bs-placement="top"
                title="Detay Gör"
              ></i>
              {": "}
              When clicked, it displays the details of the section.
            </span>
          </span>
          {/* <span>
            <span style={{ color: "#00FFAA" }}>
              Her Tur Lifeline Alınırsa (Olması Beklenen Senaryo) Finalde
              Alınabilecek İki Kat Ödülü
            </span>{" "}
            |{" "}
            <span style={{ color: "#FFD700" }}>
              Hiç Lifeline Alınmasa Finalde Alınabilecek İki Kat Ödülü
            </span>{" "}
            |{" "}
            <span style={{ color: "#FF6666" }}>Alınabilecek En Büyük Ödül</span>{" "}
            | <span style={{ color: "#66B2FF" }}>Baslangıç Miktarı</span>
          </span> */}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: ".5rem",
          marginTop: "0rem",
          marginBottom: "2rem",
        }}
      >
        {logs.map((log, i) => {
          return (
            <div
              key={i}
              style={{
                background: "#242424",
                padding: "0.5rem",
                border: "1px solid #555",
                borderRadius: "4px",
                borderColor: excludedEpisodes.includes(
                  log.lifelineAzalanOdulNotString,
                )
                  ? "#FCC"
                  : halvedEpisodes.includes(log.lifelineAzalanOdulNotString)
                    ? "#FFFEBF"
                    : "#555",
                marginBottom: "0.25rem",
                fontWeight: "bold",
                color: "white",
                display: "flex",
                flexDirection: "column",
              }}
              edisode={log.episode}
            >
              <div className="d-flex gap-3">
                <span
                  style={{
                    color: excludedEpisodes.includes(
                      log.lifelineAzalanOdulNotString,
                    )
                      ? "#FCC"
                      : halvedEpisodes.includes(log.lifelineAzalanOdulNotString)
                        ? "#FFFEBF"
                        : "#fff",
                  }}
                >
                  {log.episode}
                </span>
                <span>
                  {excludedEpisodes.includes(
                    log.lifelineAzalanOdulNotString,
                  ) && (
                    <div
                      className="d-flex align-items-center"
                      style={{ color: "#FCC" }}
                    >
                      <i
                        className="fa-solid fa-ban"
                        style={{ fontSize: "12px" }}
                      ></i>
                      <span style={{ fontSize: "13px", paddingLeft: "12px" }}>
                        Final round loss
                      </span>
                    </div>
                  )}
                  {halvedEpisodes.includes(log.lifelineAzalanOdulNotString) && (
                    <div
                      className="d-flex align-items-center"
                      style={{ color: "#FFFEBF" }}
                    >
                      <i
                        className="fa-solid fa-divide me-1"
                        style={{ fontSize: "11px" }}
                      ></i>
                      <i
                        className="fa-solid fa-2"
                        style={{ fontSize: "11px" }}
                      ></i>
                      <span style={{ fontSize: "13px", paddingLeft: "12px" }}>
                        Bankrupt or withdrew in the final
                      </span>
                    </div>
                  )}
                </span>
              </div>
              <div
                className="d-flex justify-content-between"
                style={{ fontSize: "15px" }}
              >
                <span>
                  <span style={{ color: "#00FFAA" }}>
                    {" "}
                    <span
                      className={
                        excludedEpisodes.includes(
                          log.lifelineAzalanOdulNotString,
                        ) ||
                        halvedEpisodes.includes(log.lifelineAzalanOdulNotString)
                          ? "text-decoration-none"
                          : "text-decoration-underline"
                      }
                    >
                      {log.adjustment != "halved"
                        ? (log.lifelineAzalanOdulRaw).toLocaleString(
                            "tr-TR",
                            {
                              maximumFractionDigits: 0,
                            },
                          )
                        : log.lifelineAzalanOdulRaw.toLocaleString("tr-TR", {
                            maximumFractionDigits: 0,
                          })}
                    </span>
                    {""}$
                    {excludedEpisodes.includes(
                      log.lifelineAzalanOdulNotString,
                    ) && (
                      <span style={{ color: "#FFCCCC" }}>
                        <i className="fa-solid fa-arrow-right-long mx-2"></i>
                        <span
                          className={
                            excludedEpisodes.includes(
                              log.lifelineAzalanOdulNotString,
                            )
                              ? "text-decoration-underline"
                              : "text-decoration-none"
                          }
                        >
                          0$
                        </span>
                      </span>
                    )}
                    {halvedEpisodes.includes(
                      log.lifelineAzalanOdulNotString,
                    ) && (
                      <span style={{ color: "#FFF7B0" }}>
                        <i className="fa-solid fa-arrow-right-long ms-2"></i>{" "}
                        <span
                          className={
                            halvedEpisodes.includes(
                              log.lifelineAzalanOdulNotString,
                            )
                              ? "text-decoration-underline"
                              : "text-decoration-none"
                          }
                        >
                          {(
                            Number(
                              log.lifelineAzalanOdulNotString.replace(/\./g, ""),
                            ) / 2
                          ).toLocaleString("tr-TR", {
                            maximumFractionDigits: 0,
                          })}
                          {""}$
                        </span>
                      </span>
                    )}
                  </span>{" ", console.log("log data",log.data.tours)
                  }
                  |
                  <span style={{ color: "#FFD700" }}>
                    {" " + log.lifelinesizOdul}
                  </span>{" "}
                  |<span style={{ color: "#FF6666" }}>{" " + log.max}</span> |
                  <span style={{ color: "#66B2FF" }}>{" " + log.start}</span>
                </span>
                <i
                  onClick={() => setSelectedLogDetail(detailedResults[i])}
                  data-bs-toggle="modal"
                  data-bs-target="#myModal"
                  className="fa-solid fa-circle-info"
                  style={{
                    cursor: "pointer",
                    color: excludedEpisodes.includes(
                      log.lifelineAzalanOdulNotString,
                    )
                      ? "#DAA"
                      : halvedEpisodes.includes(log.lifelineAzalanOdulNotString)
                        ? "#eeedAE"
                        : "#fff",
                  }}
                  data-bs-placement="top"
                  title="Detay Gör"
                ></i>
              </div>
            </div>
          );
        })}
      </div>

      {summary && (
        <div
          style={{
            display: "flex",
            gap: "2rem",
            marginTop: "1rem",
            fontFamily: "monospace",
            background: "#242424",
            padding: "1rem",
            borderRadius: "6px",
            color: "white",
            position: "sticky",
            bottom: "1rem",
            left: "30%",
            justifyContent: "center",
            border: "1px solid #fff",
            marginBottom: "2rem",
            width: "100%",
            zIndex: "99",
          }}
        >
          <div style={{ flex: 1 }}>
            <h5
              style={{
                borderBottom: "1px solid #555",
                paddingBottom: "0.3rem",
              }}
            >
              Overall Average Award <br />
              <div
                className="lh-lg"
                style={{ fontSize: "13px", margin: "15px 0 25px 0px" }}
              >
                <b className=" text-decoration-underline">Note:</b>{" "}
                The prize is calculated based on the assumption that contestants either answer the "Double" or "None" final question correctly each time they reach the final, thus receiving double the prize.
                <span className="d-block mt-3">So;</span>
                <div className="d-flex">
                  <span
                    className="d-flex align-items-center"
                    style={{ color: "#FCC" }}
                  >
                    <i
                      className="fa-solid fa-ban"
                      style={{ fontSize: "9px" }}
                    ></i>
                    <span style={{ fontSize: "11px", paddingLeft: "12px" }}>
                      Final round loss
                    </span>
                  </span>
                  <span className="mx-2">ve</span>
                  <span
                    className="d-flex align-items-center"
                    style={{ color: "#FFFEBF" }}
                  >
                    <i
                      className="fa-solid fa-divide me-1"
                      style={{ fontSize: "10px" }}
                    ></i>
                    <i
                      className="fa-solid fa-2"
                      style={{ fontSize: "10px" }}
                    ></i>
                    <span style={{ fontSize: "11px", paddingLeft: "10px" }}>
                      Bankrupt or withdrew in the final
                    </span>
                  </span>
                </div>
                <span>situations are not included.</span>
              </div>
              {/* <p
                className="lh-lg"
                style={{ fontSize: "13px", marginTop: "1rem" }}
              >
                Yarışmacıların finale geldikleri her seferde İki Katı ya da Hiç
                final sorusunu bilip iki katı ödülü aldıkları varsayılarak
                hesaplanan ödül.
              </p> */}
            </h5>
            {/* <p>
              * Bu sayılar her bölüm verilecek ödül miktarı olarak kabul
              edeceğimiz ortalamadır.
            </p>
            <p>
              * Azalma = Yarışmacıların tur sonlarında lifeline alarak parayı
              azaltması.
            </p>
            <hr /> */}
            <p>At the end of each round, the contestants:</p>
            <p>
              In the scenario where lifeline is not included:{" "}
              {summary.original.avgNoReduction.toLocaleString("tr-TR", {
                maximumFractionDigits: 0,
              })}{" "}
              $
            </p>
            <p>
              In the script lifeline received:{" "}
              {summary.original.avgReduced.toLocaleString("tr-TR", {
                maximumFractionDigits: 0,
              })}{" "}
              $
              <span style={{ fontSize: "14px" }}>
                {" (average reward amount per episode) "}
              </span>
            </p>
          </div>
          <div style={{ flex: 1 }}>
            <h5
              style={{
                borderBottom: "1px solid #555",
                paddingBottom: "0.3rem",
              }}
            >
              Final Average Prize
              <div
                className="lh-lg"
                style={{ fontSize: "13px", margin: "15px 0 25px 0px" }}
              >
                <b className=" text-decoration-underline">Note:</b>{" "}
                The prize is calculated taking into account scenarios such as contestants winning nothing by incorrectly answering the "Double or Nothing" question when they reach the final, receiving the prize and withdrawing without even seeing the question, and bankruptcy. These are the values ​​to be considered. These values ​​are the realistic average of the prize amounts to be given in each episode.
              </div>
            </h5>
            <p>At the end of each round, the contestants:</p>
            <p>
              In the final scenario where lifeline is not included:{" "}
              {summary.adjusted.avgNoReduction.toLocaleString("tr-TR", {
                maximumFractionDigits: 0,
              })}{" "}
              $
            </p>
            <p>
              In the final scenario <b style={{ textDecoration: "underline" }}>(main script)</b> that Lifeline received:{" "}
              {" "}
              <span style={{ fontSize: "18px", color: "#0f0" }}>
                {summary.adjusted.avgReduced?.toLocaleString("tr-TR", {
                  maximumFractionDigits: 0,
                })}
                <i className="fa-solid fa-arrow-right-long mx-2"></i>
                {roundToNearestHundreds(
                  summary.adjusted.avgReduced,
                )?.toLocaleString("tr-TR", {
                  maximumFractionDigits: 0,
                })}
                ${" "}
              </span>
              <span style={{ fontSize: "15px", color: "#0f0" }}>
                {"(average reward amount per episode) "}
              </span>
            </p>
          </div>
        </div>
      )}

      <SimulationDetailModal data={selectedLogDetail} />
    </div>
  );
}

export default SimulationApp;
