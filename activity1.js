document.addEventListener('DOMContentLoaded', () => {
    const shapeSelect = document.getElementById('shapeSelect');
    const inputFields = document.getElementById('inputFields');
    const calculateBtn = document.getElementById('calculateBtn');
    const perimeterResult = document.getElementById('perimeterResult');

    function loadInputFields() {
        const selectedShape = shapeSelect.value;
        inputFields.innerHTML = ''; // Clear previous inputs

        if (selectedShape === 'rectangle') {
            inputFields.innerHTML = `
                <div class="input-group">
                    <label for="length">Length:</label>
                    <input type="number" id="length" step="any">
                </div>
                <div class="input-group">
                    <label for="width">Width:</label>
                    <input type="number" id="width" step="any">
                </div>
            `;
        } else if (selectedShape === 'square') {
            inputFields.innerHTML = `
                <div class="input-group">
                    <label for="side">Side Length:</label>
                    <input type="number" id="side" step="any">
                </div>
            `;
        } else if (selectedShape === 'circle') {
            inputFields.innerHTML = `
                <div class="input-group">
                    <label for="radius">Radius:</label>
                    <input type="number" id="radius" step="any">
                </div>
            `;
        } else if (selectedShape === 'triangle') {
            inputFields.innerHTML = `
                <div class="input-group">
                    <label for="triSide">Side Length:</label>
                    <input type="number" id="triSide" step="any">
                </div>
            `;
        }
    }

    function calculatePerimeter() {
        const selectedShape = shapeSelect.value;
        let perimeter = 0;

        if (selectedShape === 'rectangle') {
            const length = parseFloat(document.getElementById('length').value);
            const width = parseFloat(document.getElementById('width').value);
            if (!isNaN(length) && !isNaN(width)) {
                perimeter = 2 * (length + width);
            }
        } else if (selectedShape === 'square') {
            const side = parseFloat(document.getElementById('side').value);
            if (!isNaN(side)) {
                perimeter = 4 * side;
            }
        } else if (selectedShape === 'circle') {
            const radius = parseFloat(document.getElementById('radius').value);
            if (!isNaN(radius)) {
                perimeter = 2 * Math.PI * radius;
            }
        } else if (selectedShape === 'triangle') {
            const triSide = parseFloat(document.getElementById('triSide').value);
            if (!isNaN(triSide)) {
                perimeter = 3 * triSide;
            }
        }

        if (perimeter > 0) {
            perimeterResult.textContent = perimeter.toFixed(2); // Display with 2 decimal places
        } else {
            perimeterResult.textContent = "Invalid input. Please enter valid numbers.";
        }
    }

    // Event Listeners
    shapeSelect.addEventListener('change', loadInputFields);
    calculateBtn.addEventListener('click', calculatePerimeter);

    // Initial load of input fields
    loadInputFields();
});