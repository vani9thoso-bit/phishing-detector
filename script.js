// Check if the host part is an IP address like 192.168.1.1
function hasIpAddress(url) {
  var cleanUrl = url.replace("https://", "").replace("http://", "");
  var host = cleanUrl.split("/")[0].split(":")[0];
  var parts = host.split(".");
  if (parts.length !== 4) return false;
  for (var i = 0; i < 4; i++) {
    if (parts[i] === "" || isNaN(parts[i])) return false;
  }
  return true;
}

// Check for common phishing words (+10 each, max 20 points)
function checkKeywords(lowerUrl, failedChecks) {
  var words = ["login", "verify", "update", "bank", "free", "secure"];
  var points = 0;
  for (var i = 0; i < words.length; i++) {
    if (lowerUrl.includes(words[i])) {
      failedChecks.push("Contains suspicious word: " + words[i]);
      if (points < 20) points += 10;
    }
  }
  return points;
}

// Main function called when the Check button is clicked
function checkUrl() {
  var url = document.getElementById("urlInput").value.trim();
  if (url === "") {
    alert("Please enter a URL!");
    return;
  }
  var lowerUrl = url.toLowerCase();
  var score = 0;
  var failedChecks = [];
  if (!lowerUrl.startsWith("https")) { score += 20; failedChecks.push("Does not start with https (+20)"); }
  if (url.length > 75) { score += 15; failedChecks.push("Longer than 75 characters (+15)"); }
  if (url.includes("@")) { score += 20; failedChecks.push("Contains '@' symbol (+20)"); }
  if (hasIpAddress(lowerUrl)) { score += 25; failedChecks.push("Contains IP address instead of domain (+25)"); }
  score += checkKeywords(lowerUrl, failedChecks);
  if (url.split(".").length - 1 > 3) { score += 10; failedChecks.push("Has more than 3 dots (+10)"); }
  showResult(score, failedChecks);
}

// Show the failed checks list and final colored verdict
function showResult(score, failedChecks) {
  var list = document.getElementById("checksList");
  var verdict = document.getElementById("verdict");
  list.innerHTML = "";
  if (failedChecks.length === 0) { failedChecks.push("No issues found in these basic checks."); }
  for (var i = 0; i < failedChecks.length; i++) {
    var item = document.createElement("li");
    item.textContent = failedChecks[i];
    list.appendChild(item);
  }
  if (score < 30) { verdict.textContent = "Safe (Risk Score: " + score + ")"; verdict.style.color = "lightgreen"; }
  else if (score <= 60) { verdict.textContent = "Suspicious (Risk Score: " + score + ")"; verdict.style.color = "orange"; }
  else { verdict.textContent = "Dangerous (Risk Score: " + score + ")"; verdict.style.color = "red"; }
}
