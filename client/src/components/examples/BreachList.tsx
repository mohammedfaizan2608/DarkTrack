import BreachList from "../BreachList";

export default function BreachListExample() {
  const breaches = [
    {
      id: "1",
      name: "LinkedIn",
      domain: "linkedin.com",
      breachDate: "2021-06-22",
      dataClasses: ["Email addresses", "Phone numbers", "Usernames"],
      pwnCount: 700000000,
      description:
        "In June 2021, data allegedly belonging to 700M LinkedIn users was posted for sale on a dark web forum.",
    },
    {
      id: "2",
      name: "Adobe",
      domain: "adobe.com",
      breachDate: "2013-10-04",
      dataClasses: ["Email addresses", "Passwords", "Usernames"],
      pwnCount: 152445165,
      description:
        "In October 2013, 153 million Adobe accounts were breached with each containing an internal ID, username, email, encrypted password and a password hint in plain text.",
    },
  ];

  return (
    <div className="max-w-2xl p-6">
      <BreachList breaches={breaches} />
    </div>
  );
}
