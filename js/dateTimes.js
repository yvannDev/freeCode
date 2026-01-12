const timeElement = document.querySelector('.timesZone')
const dateElement = document.querySelector('.dateZone')

function formatTime(date) {
    const hours12 = date.getHours() % 12 || 12;
    const minutes = date.getMinutes();
    const isAm = date.getHours() < 12;
  
    return `${hours12.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}${isAm? "" : ""}`;
  }
  
  /**
   * @param {Date} date
   */
  function formatDate(date) {
    const DAYS = [
      "Sund",
      "Mond",
      "Tuesd",
      "Wedn",
      "Thursd",
      "Frid",
      "Saturd"
    ];
    const MONTHS = [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12"
    ];
  
    return `${DAYS[date.getDay()]}, ${
      MONTHS[date.getMonth()]
    } ${date.getDate()} ${date.getFullYear()}`;
  }
  
  setInterval(() => {
    const now = new Date();
  
    timeElement.textContent = formatTime(now);
    dateElement.textContent = formatDate(now);
  }, 200);
  