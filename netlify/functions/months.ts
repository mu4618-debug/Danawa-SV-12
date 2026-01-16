import type { Handler } from "@netlify/functions";

interface MonthOption {
  value: string;
  label: string;
}

const handler: Handler = async () => {
  const months: MonthOption[] = [
    { value: "2025-12-00", label: "2025년 12월" },
    { value: "2025-11-00", label: "2025년 11월" },
    { value: "2025-10-00", label: "2025년 10월" },
    { value: "2025-09-00", label: "2025년 9월" },
    { value: "2025-08-00", label: "2025년 8월" },
    { value: "2025-07-00", label: "2025년 7월" },
    { value: "2025-06-00", label: "2025년 6월" },
    { value: "2025-05-00", label: "2025년 5월" },
    { value: "2025-04-00", label: "2025년 4월" },
    { value: "2025-03-00", label: "2025년 3월" },
    { value: "2025-02-00", label: "2025년 2월" },
    { value: "2025-01-00", label: "2025년 1월" },
  ];

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify(months),
  };
};

export { handler };
