let root = null;
let nodes = [];
let sequence = [];
let currentStep = 0;
let timer = null;

const programs = {
    preorder: [
        "function preorder(node) {",
        "    if (node === null) return;",
        "    visit(node);",
        "    preorder(node.left);",
        "    preorder(node.right);",
        "}"
    ],

    inorder: [
        "function inorder(node) {",
        "    if (node === null) return;",
        "    inorder(node.left);",
        "    visit(node);",
        "    inorder(node.right);",
        "}"
    ],

    postorder: [
        "function postorder(node) {",
        "    if (node === null) return;",
        "    postorder(node.left);",
        "    postorder(node.right);",
        "    visit(node);",
        "}"
    ]
};

function loadExample(number) {
    const value = number === 1
        ? document.getElementById("example1").value
        : document.getElementById("example2").value;

    document.getElementById("treeInput").value = value;
    buildTree();
}

function buildTree() {
    stopAnimation();

    const input = document.getElementById("treeInput")
        .value.trim();

    if (!input) {
        showMessage("Please enter tree values.");
        return;
    }

    const values = input.split(/[\s,]+/).filter(Boolean);

    if (values.length > 31) {
        showMessage("Maximum 31 nodes allowed.");
        return;
    }

    if (values[0] === "#") {
        showMessage("Root cannot be empty.");
        return;
    }

    const list = values.map(value =>
        value === "#" ? null : {
            value,
            left: null,
            right: null,
            element: null
        }
    );

    for (let i = 1; i < list.length; i++) {
        if (list[i] && !list[Math.floor((i - 1) / 2)]) {
            showMessage("A node cannot have an empty parent.");
            return;
        }
    }

    list.forEach((node, i) => {
        if (node) {
            node.left = list[2 * i + 1] || null;
            node.right = list[2 * i + 2] || null;
        }
    });

    root = list[0];
    nodes = list.filter(Boolean);

    resetTree();
    drawTree();

    showMessage("Binary tree created successfully!");
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

function drawTree() {
    const area = document.getElementById("tree");
    area.innerHTML = "";

    if (!root) return;

    let order = 0;
    let maxDepth = 0;
    const placed = [];

    function arrange(node, depth) {
        if (!node) return;

        maxDepth = Math.max(maxDepth, depth);

        arrange(node.left, depth + 1);

        node.x = order++;
        node.y = depth;
        placed.push(node);

        arrange(node.right, depth + 1);
    }

    arrange(root, 0);

    const width = Math.max(500, order * 85);
    const height = Math.max(300, (maxDepth + 1) * 90 + 50);

    area.style.minWidth = width + "px";
    area.style.height = height + "px";

    const x = node =>
        35 + node.x * (width - 70) / Math.max(1, order - 1);

    const y = node => 40 + node.y * 88;

    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg", "svg"
    );

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    placed.forEach(node => {
        [node.left, node.right].forEach(child => {
            if (!child) return;

            const line = document.createElementNS(
                "http://www.w3.org/2000/svg", "line"
            );

            line.setAttribute("x1", x(node));
            line.setAttribute("y1", y(node));
            line.setAttribute("x2", x(child));
            line.setAttribute("y2", y(child));
            line.setAttribute("class", "edge");

            svg.appendChild(line);
        });
    });

    area.appendChild(svg);

    placed.forEach(node => {
        const circle = document.createElement("div");

        circle.className = "node";
        circle.textContent = node.value;
        circle.style.left = x(node) + "px";
        circle.style.top = y(node) + "px";

        node.element = circle;
        area.appendChild(circle);
    });
}

function preorder(node, result = []) {
    if (!node) return result;

    result.push(node);
    preorder(node.left, result);
    preorder(node.right, result);

    return result;
}

function inorder(node, result = []) {
    if (!node) return result;

    inorder(node.left, result);
    result.push(node);
    inorder(node.right, result);

    return result;
}

function postorder(node, result = []) {
    if (!node) return result;

    postorder(node.left, result);
    postorder(node.right, result);
    result.push(node);

    return result;
}

function startTraversal(type) {
    if (!root) {
        showMessage("Build a tree first.");
        return;
    }

    stopAnimation();

    if (type === "preorder") {
        sequence = preorder(root);
    } else if (type === "inorder") {
        sequence = inorder(root);
    } else {
        sequence = postorder(root);
    }

    currentStep = 0;

    nodes.forEach(node =>
        node.element.classList.remove("visited", "current")
    );

    document.getElementById("output").textContent = "";

    document.getElementById("finalStatus").textContent = "";

    showProgram(type);

    document.getElementById("programStatus").textContent =
        type.toUpperCase() + " traversal is running...";

    highlightLine(1);

    timer = setTimeout(nextStep, 700);
}

function showProgram(type) {
    const display = document.getElementById("codeDisplay");

    display.innerHTML = "";

    programs[type].forEach((line, index) => {
        const row = document.createElement("span");

        row.className = "code-line";
        row.dataset.line = index + 1;

        row.textContent =
            String(index + 1).padStart(2, "0") +
            "  " + line;

        display.appendChild(row);
    });
}

function highlightLine(line) {
    document.querySelectorAll(".code-line").forEach(row => {
        row.classList.toggle(
            "active",
            Number(row.dataset.line) === line
        );
    });
}

function nextStep() {
    if (currentStep >= sequence.length) {
        finishTraversal();
        return;
    }

    const node = sequence[currentStep];

    nodes.forEach(n =>
        n.element.classList.remove("current")
    );

    node.element.classList.add("visited", "current");

    const output = sequence
        .slice(0, currentStep + 1)
        .map(n => n.value)
        .join(" → ");

    document.getElementById("output").textContent = output;

    const type = document.getElementById("programStatus")
        .textContent.toLowerCase();

    let visitLine = type.includes("preorder") ? 3 :
                    type.includes("inorder") ? 4 : 5;

    highlightLine(visitLine);

    currentStep++;

    timer = setTimeout(nextStep, 1000);
}

function finishTraversal() {
    stopAnimation();

    document.getElementById("programStatus").textContent =
        "Traversal completed successfully.";

    document.getElementById("finalStatus").textContent =
        "✓ Program executed successfully!";

    const type = document.getElementById("programStatus")
        .textContent.toLowerCase();

    // Highlight the closing line of the displayed program.
    highlightLine(6);
}

function stopAnimation() {
    if (timer) {
        clearTimeout(timer);
        timer = null;
    }
}

function resetTree() {
    stopAnimation();

    currentStep = 0;

    nodes.forEach(node => {
        if (node.element) {
            node.element.classList.remove("visited", "current");
        }
    });

    document.getElementById("output").textContent =
        "Output will appear here";

    document.getElementById("codeDisplay").textContent = "";

    document.getElementById("programStatus").textContent =
        "Waiting for traversal...";

    document.getElementById("finalStatus").textContent = "";
}