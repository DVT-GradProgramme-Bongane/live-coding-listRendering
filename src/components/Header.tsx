export default function HeaderComponent() {
  const currentDate = new Date();
  const monthNames: String[] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "Julu",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return (
    <header>
      <h1>Ideas</h1>
      <h3>
        {monthNames[currentDate.getMonth()] + " " + currentDate.getFullYear()}
      </h3>
    </header>
  );
}
