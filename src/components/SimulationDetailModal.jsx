import React, { useState } from "react";

function SimulationDetailModal({ data }) {
  const finalDecreaseRate =
    data?.adjustment === "halved"
      ? data?.extraTime
      : data?.adjustment === "full" || data?.adjustment === "excluded"
        ? data?.lifelineCost + data?.extraTime
        : data?.extraTime;
  console.log("data: ", data, finalDecreaseRate);

  const [lastRoundValue, setLastRoundValue] = useState(0);
  let lastRoundValues;
  const combinedMultipliers = data?.answers?.map((val, index) => (
    <span key={index}>
      {data.answersOriginal[index]} questions{" "}
      <strong style={{ color: "#8A2D3B" }}>{val} true</strong>
      {" | "}
    </span>
  ));

  function roundToNearestHundreds(value) {
    return value - (value % 1000);
  }

  return (
    <div
      className="modal fade"
      id="myModal"
      tabIndex="-1"
      aria-labelledby="myModalLabel"
      // aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5
              className="modal-title d-flex align-items-center"
              id="myModalLabel"
            >
              <span>Episode {data?.episodeNo}</span>
              <span style={{ marginBottom: "-15px" }}>
                {data?.adjustment == "excluded" && (
                  <p className="alert alert-danger ms-5 w-100" role="alert">
                    <i className="fa-solid fa-circle-exclamation me-3 fs-5"></i>
                    The contestant lost because they answered incorrectly.
                  </p>
                )}
                {data?.adjustment == "halved" && (
                  <p className="alert alert-warning ms-5 w-100" role="alert">
                    <i className="fa-solid fa-circle-exclamation me-3 fs-5"></i>
                    They went bankrupt, or the finalist took the money and quit.
                  </p>
                )}
                {data?.adjustment == "full" && (
                  <p className="alert alert-success ms-5 w-100" role="alert">
                    <i className="fa-solid fa-circle-exclamation me-3 fs-5"></i>
                    The contestant answered correctly and won the prize.
                  </p>
                )}
              </span>
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <p
              className="fw-bold"
              style={{ color: "#8A2D3B", marginBottom: "8px" }}
            >
              In order of tours{" "}
            </p>
            <p className="d-inline">End of round 1st</p>{" "}
            <p className="d-inline">| End of round 2nd</p>{" "}
            <p className="d-inline">| End of round 3rd</p>{" "}
            <p className="d-inline">| End of round 4th</p>{" "}
            <p className="d-inline">| End of round 5th</p>{" "}
            <p className="d-inline">| End of round 6th |</p>
            <p>{combinedMultipliers}</p>
            <hr />
            <div style={{ fontSize: "13px", margin: "18px 0 20px 0px" }}>
              <b className=" text-decoration-underline">Note:</b> The 1%
              reductions used for time extensions are applied as a total (%{" "}
              {data?.extraTime}) in the final round.
            </div>{" "}
            <p>
              Initial Amount:{" "}
              <b style={{ color: "#1A4FC5" }}>{data?.start} $</b>
            </p>
            {data?.tours?.map((item, index) => {
              // const decreaseRate =
              //   index === 2
              //     ? data.lifelineCostMiddleRound
              //     : index === 5
              //       ? data.extraTime
              //       : data.lifelineCost;

              const decreaseRate =
                index === 2
                  ? data.lifelineCostMiddleRound // 3. tur
                  : index === 5
                    ? data.adjustment === "halved"
                      ? data.extraTime // sadece son turda %5
                      : data.adjustment === "full" ||
                          data.adjustment === "excluded"
                        ? data.lifelineCost + data.extraTime
                        : data.extraTime
                    : data.lifelineCost; // diğer tours %10

              const remaining = data?.tours?.length - index;
              const previousAmount =
                index === 0
                  ? data?.start
                  : data.tours[index - 1].afterTakeLifeline;

              const realAnswerCount = item.realAnswerCount;
              const calculationAmount = realAnswerCount * previousAmount;
              lastRoundValues = index === 5 ? calculationAmount : 0;

              const calculationNote = (
                <>
                  <b style={{ color: "#8A2D3B" }}>{realAnswerCount}</b> x{" "}
                  {previousAmount?.toLocaleString("tr-TR", {
                    maximumFractionDigits: 0,
                  })}
                  {""}$
                </>
              );

              const decreaseText =
                index === 2
                  ? "Golden Lifeline"
                  : index === 5
                    ? decreaseRate === 15
                      ? "Lifeline & Extra Time"
                      : "Extra Time"
                    : "Lifeline";

              return (
                <p key={index}>
                  One was eliminates in round {index + 1}. Remaining contestant is:{" "}
                  {remaining} | Amount: ({calculationNote}){" "}
                  <b>
                    {calculationAmount?.toLocaleString("tr-TR", {
                      maximumFractionDigits: 0,
                    })}
                    $
                  </b>{" "}
                  (with {decreaseText} decreased by %{decreaseRate} to{" "}
                  {(
                    calculationAmount *
                    (1 - decreaseRate / 100)
                  )?.toLocaleString("tr-TR", {
                    maximumFractionDigits: 0,
                  })}
                  $)
                </p>
              );
            })}
            <hr />
            <p>7th round (final round):</p>
            <p style={{ marginBottom: "-5px" }}>
              <b>Decrease</b> = This refers to the amount of money contested
              decreasing by taking extra time during a round or using lifelines at
              the end of a round. We assume this will decrease in each round.
              Therefore, we are using the decreased amount as the basis. The
              undecreased amount is for informational purposes only.
            </p>
            <div style={{ fontSize: "13px", margin: "18px 0 20px 0px" }}>
              <b className=" text-decoration-underline">Note:</b> The prize to
              be received at the end of this section is the underlined one.
            </div>
            <p className="mt-3 fw-bold">
              <span style={{ color: "#04701C", fontSize: "18px" }}>
                Decreased
              </span>
              {" / "}
              <span style={{ color: "#C09302" }}>Not Decreased</span>
            </p>
            <p>{data?.tours[5].max}</p>
            <b style={{ marginBottom: "5px" }}>Contestant:</b>
            <span>
              {(data?.adjustment === "halved" ||
                data?.adjustment === "full") && (
                <p style={{ marginBottom: "5px" }}>
                  - If they take the money and leave{" "}
                  <span
                    className={
                      data?.adjustment === "halved" ||
                      data?.adjustment === "excluded"
                        ? "text-decoration-underline"
                        : "text-decoration-none"
                    }
                  >
                    <b style={{ color: "#04701C", fontSize: "20px" }}>
                      {(
                        lastRoundValues *
                        (1 - finalDecreaseRate / 100)
                      )?.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}
                      <i className="fa-solid fa-arrow-right-long ms-2 mx-2"></i>
                      {(data?.adjustment === "excluded"
                        ? 0
                        : roundToNearestHundreds(
                            lastRoundValues * (1 - finalDecreaseRate / 100),
                          )
                      )?.toLocaleString("tr-TR", {
                        maximumFractionDigits: 0,
                      })}
                      {""}$
                    </b>
                    {" / "}
                    <b style={{ color: "#C09302" }}>
                      {(() => {
                        const half = data?.lifelinesizOdul / 2;

                        const right =
                          data?.adjustment === "excluded"
                            ? 0
                            : roundToNearestHundreds(half);

                        return (
                          <>
                            {half?.toLocaleString("tr-TR", {
                              maximumFractionDigits: 0,
                            })}
                            <i className="fa-solid fa-arrow-right-long ms-2 mx-2"></i>
                            {right?.toLocaleString("tr-TR", {
                              maximumFractionDigits: 0,
                            })}
                            $
                          </>
                        );
                      })()}
                    </b>
                  </span>
                </p>
              )}
              <p>
                - If you answer the final question with Double or Nothing:{" "}
                <span
                  className={
                    data?.adjustment === "full" ||
                    data?.adjustment === "excluded"
                      ? "text-decoration-underline"
                      : "text-decoration-none"
                  }
                >
                  <b style={{ color: "#04701C", fontSize: "20px" }}>
                    {(() => {
                      // const base = data?.lifelineleAzalanOdul ;
                      const base =
                        lastRoundValues * (1 - finalDecreaseRate / 100) * 2;

                      // const base =
                      //   data?.adjustment === "halved"
                      //     ? data?.lifelinesizOdul // lifeline azaltması yok
                      //     : lastRoundValues
                      //       ? lastRoundValues * 2 * (1 - data?.extraTime / 100)
                      //       : data?.lifelineleAzalanOdul;

                      const right =
                        data?.adjustment === "excluded"
                          ? 0
                          : roundToNearestHundreds(base);

                      return (
                        <>
                          {base?.toLocaleString("tr-TR", {
                            maximumFractionDigits: 0,
                          })}
                          <i className="fa-solid fa-arrow-right-long ms-2 mx-2"></i>
                          {right?.toLocaleString("tr-TR", {
                            maximumFractionDigits: 0,
                          })}
                          {""}$
                        </>
                      );
                    })()}
                  </b>
                  {" / "}
                  <b style={{ color: "#C09302" }}>
                    {data?.lifelinesizOdul?.toLocaleString("tr-TR", {
                      maximumFractionDigits: 0,
                    })}
                    <i className="fa-solid fa-arrow-right-long ms-2 mx-2"></i>
                    {(data?.adjustment === "excluded"
                      ? 0
                      : roundToNearestHundreds(data?.lifelinesizOdul)
                    )?.toLocaleString("tr-TR", {
                      maximumFractionDigits: 0,
                    })}
                    {""}$
                  </b>
                </span>
              </p>
            </span>
            <p>
              The Biggest Prize You Can Win:{" "}
              <b style={{ color: "#D44", fontSize: "17px" }}>
                {data?.max?.toLocaleString("tr-TR", {
                  maximumFractionDigits: 0,
                })}{" "}
                $
              </b>
            </p>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SimulationDetailModal;
