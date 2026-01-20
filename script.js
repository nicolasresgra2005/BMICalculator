function CalculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value) / 100; // convert cm to meters

  if (weight && heightCm) {
        const bmi = (weight / (heightCm * heightCm)).toFixed(2);
        document.getElementById('result').textContent = `Your BMI is: ${bmi}`;
    } else {
        document.getElementById('result').textContent = 'Please enter valid weight and height values.';
    }
}