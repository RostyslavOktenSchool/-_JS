const pairList = document.getElementById("pairList");

    function isValidPair(input) {
      const regex = /^\s*([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)\s*$/;
      return regex.test(input);
    }

    function addPair() {
      const input = document.getElementById("pairInput").value;
      if (!isValidPair(input)) {
        alert("Invalid format. Use Name=Value with alphanumeric characters.");
        return;
      }
      const [name, value] = input.split("=").map(s => s.trim());
      const option = document.createElement("option");
      option.text = `${name}=${value}`;
      pairList.add(option);
      document.getElementById("pairInput").value = "";
    }

    function sortList(by) {
      const items = Array.from(pairList.options);
      items.sort((a, b) => {
        const [nameA, valueA] = a.text.split("=");
        const [nameB, valueB] = b.text.split("=");
        return by === "name"
          ? nameA.localeCompare(nameB)
          : valueA.localeCompare(valueB);
      });
      pairList.innerHTML = "";
      items.forEach(item => pairList.add(item));
    }

    function deleteSelected() {
      const selected = Array.from(pairList.selectedOptions);
      selected.forEach(option => option.remove());
    }