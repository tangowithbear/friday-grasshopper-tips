const posts = [
  {
    "no": "01",
    "id": "tip-01",
    "date": "2023-12-22",
    "topic": "Data trees",
    "media": "media/01.jpg",
    "lines": [
      "Struggling with Grasshopper's data tree structure? 🌿",
      "Look around! Sets and lists are a big part of our daily lives, often going unnoticed."
    ],
    "title": "Everyday data trees"
  },
  {
    "no": "02",
    "id": "tip-02",
    "date": "2024-01-05",
    "topic": "Path Mapper",
    "media": "media/02.jpg",
    "lines": [
      "Looking for a shortcut to rearrange data? 🔍 Explore the \"Path Mapper\" – your Swiss knife 🛠️ for tree restructuring. 🌿 Modify the tree by specifying paths and operations."
    ],
    "title": "As easy as ABC"
  },
  {
    "no": "03",
    "id": "tip-03",
    "date": "2024-01-12",
    "topic": "Graft",
    "media": "media/03.jpg",
    "lines": [
      "Graft operations offer a simple yet powerful solution for securing your data flow. Occasionally, data becomes corrupted along the way. By grafting your list at the start, each item gets its own \"container,\" allowing for separate operations.This ensures that if something goes wrong, it won't impact its neighbours. Here's a quick example: a heatmap created from a long list of large numbers (coming outside of grasshopper). Results with and without grafting. 📊"
    ],
    "title": "The Power of Graft"
  },
  {
    "no": "04",
    "id": "tip-04",
    "date": "2024-01-19",
    "topic": "Unflatten Tree",
    "media": "media/04.jpg",
    "lines": [
      "Need your data to have a specific structure? Check the unflatten component to effortlessly copy the structure from a given tree.🌳"
    ],
    "title": "Unflatten"
  },
  {
    "no": "05",
    "id": "tip-05",
    "date": "2024-01-26",
    "topic": "Relative Item",
    "media": "media/05.jpg",
    "lines": [
      "Beauty often lies not just in elements, but in their relationship. When connecting elements within a regular data structure, explore the Relative Item component. It links the items based on provided data tree notation."
    ],
    "title": "A way to connect"
  },
  {
    "no": "06",
    "id": "tip-06",
    "date": "2024-02-02",
    "topic": "Relative Item 2",
    "media": "media/06.jpg",
    "lines": [
      "Follow-up from last week's tip: When connecting items from two separate trees, use the Relative Item 2 component. This component links items from different trees using the provided data tree notation, which is particularly useful for space structures."
    ],
    "title": "It takes two"
  },
  {
    "no": "07",
    "id": "tip-07",
    "date": "2024-02-09",
    "topic": "Gene Pool",
    "media": "media/07.jpg",
    "lines": [
      "Optimize script organisation with the 'Gen Pool' component for multiple inputs in the same range. It keeps your script tidy by grouping them together."
    ],
    "title": "Multiple Inputs"
  },
  {
    "no": "08",
    "id": "tip-08",
    "date": "2024-02-23",
    "topic": "Split & Combine",
    "media": "media/08.jpg",
    "lines": [
      "Some components are made for each other… A few of those are 'split' and 'combine'. The split of the given input happens when the items are filtered based on a data tree notation mask. Each missing item in the resulting lists is replaced by the null object, keeping its place 'on hold', which means you can put the parts together like a puzzle."
    ],
    "title": "A perfect couple"
  },
  {
    "no": "09",
    "id": "tip-09",
    "date": "2024-03-01",
    "topic": "Masks",
    "media": "media/09.mp4",
    "lines": [
      "Simple yet powerful idea ✨: to make your masks dynamic use concatenation💡💪"
    ],
    "title": "Dynamic masks"
  },
  {
    "no": "10",
    "id": "tip-10",
    "date": "2024-03-08",
    "topic": "Data trees",
    "media": "media/10.jpg",
    "lines": [
      "Follow-up from tip #8: A perfect couple in action! 🌟 I found this gem in the timeless classic \"ESSENTIAL ALGORITHMS AND DATA STRUCTURES FOR GRASSHOPPER\" by Rajaa Issa. This book is pure gold. 💎",
      "P.S.: The book also includes syntax for your tree masks. 🌳"
    ],
    "title": "Split and Combine"
  },
  {
    "no": "11",
    "id": "tip-11",
    "date": "2024-03-15",
    "topic": "Sorting",
    "media": "media/11.gif",
    "lines": [
      "To sort points radially on a given plane, use the Atang2 function. It calculates the angle θ between the x-axis of the plane and the ray from the origin to the point, in radians."
    ],
    "title": "Radial sort"
  },
  {
    "no": "12",
    "id": "tip-12",
    "date": "2024-03-22",
    "topic": "Data trees",
    "media": "media/12.gif",
    "lines": [
      "Need to create or modify a data tree directly within the component? Simply check the 'Manage collection' option. This feature enables users to easily add, remove, and modify items and paths."
    ],
    "title": "Data tree from scratch"
  },
  {
    "no": "13",
    "id": "tip-13",
    "date": "2024-04-05",
    "topic": "Sift Pattern",
    "media": "media/13.jpg",
    "lines": [
      "Filtering data without losing tree structure? Explore the 'Sift pattern' component. It maintains data consistency by replacing uncalled elements with null objects."
    ],
    "title": "Filtering: Keep Your Data Structure Intact"
  },
  {
    "no": "14",
    "id": "tip-14",
    "date": "2024-04-05",
    "topic": "Member Index",
    "media": "media/14.jpg",
    "lines": [
      "Searching for a particular item? Check the 'Member Index' component. It finds the indices of all occurrences of a specific item or items."
    ],
    "title": "Locate Items Easily"
  },
  {
    "no": "15",
    "id": "tip-15",
    "date": "2024-05-03",
    "topic": "Metahopper",
    "media": "media/15.gif",
    "lines": [
      "Looking for a way to control script execution? Check out the Group Toggle component from the Metahopper plugin. It allows you to enable or disable a group of components in just one click."
    ],
    "title": "Group Toggle"
  },
  {
    "no": "16",
    "id": "tip-16",
    "date": "2024-05-10",
    "topic": "Paths",
    "media": "media/16.gif",
    "lines": [
      "Seeking an alternative to concatenating path addresses or masks? Try expressions. Specify variables with curly brackets. Here's a quick example: {0} corresponds to the first input (x), {1} to the second input (y)."
    ],
    "title": "Dynamic paths"
  },
  {
    "no": "17",
    "id": "tip-17",
    "date": "2024-05-24",
    "topic": "Vectors",
    "media": "media/17.gif",
    "lines": [
      "Seeking a way to align vectors? This job can be done with a simple rotation. Use the reflex angle between the initial vector and the target vector as the rotation angle, and their cross product as the rotation axis."
    ],
    "title": "Aligning Vectors"
  },
  {
    "no": "18",
    "id": "tip-18",
    "date": "2024-07-12",
    "topic": "Path Mapper",
    "media": "media/18.jpg",
    "lines": [
      "In the Grasshopper Universe, the impossible becomes possible: leaves exist without branches or trunks! 🌿 All you need is the magic wand called the \"Path Mapper” 💫"
    ],
    "title": "Data Magic"
  },
  {
    "no": "19",
    "id": "tip-19",
    "date": "2024-09-13",
    "topic": "Save State",
    "media": "media/19.gif",
    "lines": [
      "Found a promising parameter combination? Don’t lose it! Save the state:",
      "Go to the upper menu bar → Solution → Save State. This saves the current parameters' values (including colours) so you can restore them anytime."
    ],
    "title": "Save the state"
  },
  {
    "no": "20",
    "id": "tip-20",
    "date": "2024-09-20",
    "topic": "Data trees",
    "media": "media/20.jpg",
    "lines": [
      "Sometimes, your data tree might need to be filled in with missing parts. Here are some useful components for that:",
      "Simple Panel: Manually input text or numbers.",
      "Replace Members: Easily replace values.",
      "Unflatten: Copy a data structure from another set.",
      "Combine: The best way to merge data trees."
    ],
    "title": "Missing data"
  },
  {
    "no": "21",
    "id": "tip-21",
    "date": "2024-09-20",
    "topic": "Sliders",
    "media": "media/21.gif",
    "lines": [
      "This is more of a discussion than a tip. What do you use to automate your sliders? I use Grasshopper.Kernel.Special.GH_NumberSlider (quick example below), though I find it a bit overcomplicated 😂."
    ],
    "title": "AUTOMATE SLIDER"
  },
  {
    "no": "22",
    "id": "tip-22",
    "date": "2024-10-11",
    "topic": "Geometry",
    "media": "media/22.gif",
    "lines": [
      "To find the shortest distance between two lines* or two curves use Line / Line Intersection Component or Curve Proximity Component accordingly.",
      "P.S.: Taking the cross product of the direction vectors of the given lines will also work."
    ],
    "title": "2 LINES SHORTEST DISTANCE"
  },
  {
    "no": "23",
    "id": "tip-23",
    "date": "2024-11-22",
    "topic": "Geometry",
    "media": "media/23.jpg",
    "lines": [
      "The \"center\" of a shape can mean different things: area centroid, barycenter, edge average, etc. These points don’t always align and can even fall outside the shape. Fortunately, Grasshopper's Polygon Center component calculates various \"centers\" for closed polylines."
    ],
    "title": "Find your Center"
  },
  {
    "no": "24",
    "id": "tip-24",
    "date": "2024-12-06",
    "topic": "Visualisation",
    "media": "media/24.jpg",
    "lines": [
      "For those who prefer pictures over numbers (guilty!), Grasshopper makes it easy with native components to visualize data directly on the canvas. Check out this quick example: a bar chart created from a list of data. Because who needs math when you can have pretty pictures ?"
    ],
    "title": "Data VIz"
  },
  {
    "no": "25",
    "id": "tip-25",
    "date": "2024-12-06",
    "topic": "Parameters",
    "media": "media/25.jpg",
    "lines": [
      "Named objects make code easier to understand and maintain. You can use scripting components like Python or C# to access and extract inputs NickNames.",
      "❆❆❆❆❆",
      "Fun fact: By December, male reindeer shed their antlers, while females keep theirs throughout the winter. So, Santa’s sleigh is powered by an all-girl squad!",
      "Not sure about Rudolph though 🎄🦌"
    ],
    "title": "Floating Parameter NickName"
  },
  {
    "no": "26",
    "id": "tip-26",
    "date": "2025-02-28",
    "topic": "Geometry",
    "media": "media/26.jpg",
    "lines": [
      "Sometimes, geometries repeat, creating duplicates. Some components handle this automatically (e.g. for points), but others don’t. In such cases, use unique object properties for comparison. For example, instead of comparing straight edges, compare their middle points."
    ],
    "title": "Identify Duplicates"
  },
  {
    "no": "27",
    "id": "tip-27",
    "date": "2025-07-25",
    "topic": "Mesh Colours",
    "media": "media/27.gif",
    "lines": [
      "Want to bake a colored mesh in Grasshopper without plugins?",
      "Use the “Mesh Colours” component. It adds vertex colors to your mesh for gradients, heatmaps, and more. To see the colors, switch the Rhino viewport to Shaded or Rendered mode.",
      "Thanks to Ertunc Hunkar for the reminder in one of his Grasshopper challenges!"
    ],
    "title": "Bring your colors"
  },
  {
    "no": "28",
    "id": "tip-28",
    "date": "2025-08-15",
    "topic": "Archicad",
    "media": "media/28.png",
    "lines": [
      "If Archicad is your BIM weapon software of choice, you can bring mesh vertex colors into it with just one click by using Grasshopper Archicad Live Connection and the RGB Mesh GH Object created by Dániel Kovács. Here is a quick example with visualizing daylight simulations",
      "Big thanks to PAZ Academy for introducing this !"
    ],
    "title": "Bring your colors.. to Archicad"
  },
  {
    "no": "29",
    "id": "tip-29",
    "date": "2025-08-29",
    "topic": "Preview",
    "media": "media/29.gif",
    "lines": [
      "Too much geometry in your preview? Use the \"Preview Boundary\" option to quickly locate and isolate parts of your script in the viewport."
    ],
    "title": "Draw the boundaries"
  },
  {
    "no": "30",
    "id": "tip-30",
    "date": "2025-09-12",
    "topic": "Curves",
    "media": "media/30.png",
    "lines": [
      "Curve parametrization isn’t always obvious. The curve’s parameter space (t-domain) is rarely proportional to its length. That means the “middle” parameter (t=0.5) isn’t the same as the point halfway along its length.",
      "P.S: ⚠️ Don’t confuse the t input (a parameter, unitless) with a point (location, XYZ) Grasshopper maps the parameter to a position, but they’re not the same thing."
    ],
    "title": "Lost in the Middle"
  },
  {
    "no": "31",
    "id": "tip-31",
    "date": "2025-09-26",
    "topic": "Counter",
    "media": "media/31.gif",
    "lines": [
      "Need to process items step by step ? => use a Counter.",
      "No Counter in your arsenal? => Fake it with a Data Recorder + Mass Addition."
    ],
    "title": "One by One"
  },
  {
    "no": "32",
    "id": "tip-32",
    "date": "2025-10-10",
    "topic": "GhGL",
    "media": "media/32.gif",
    "lines": [
      "With the GhGL plugin, you can run real-time OpenGL shaders directly in Grasshopper. The code inside the component gives you full control over how the lines are rendered, styled, and animated in the viewport."
    ],
    "title": "OpenGL Shader"
  },
  {
    "no": "33",
    "id": "tip-33",
    "date": "2025-11-14",
    "topic": "Operators",
    "media": "media/33.png",
    "lines": [
      "In Grasshopper, operators aren’t just for numbers.",
      "You can add, subtract, and multiply points, vectors, and even colours.",
      "Read David Rutten’s classic explanation of Grasshopper operators"
    ],
    "link": "https://www.grasshopper3d.com/forum/topics/specific-operators-addition-subtraction-multiplication-etc",
    "title": "Operate Everything"
  },
  {
    "no": "34",
    "id": "tip-34",
    "date": "2025-12-12",
    "topic": "Curves",
    "media": "media/34.gif",
    "lines": [
      "Your curve looks smooth in Rhino 😌",
      "…but terrifies CAM software 😱",
      "Perfect Curve is often just… a well-behaved set of arcs 📐 One way to get there: Curve to Arcs plugin by Manas Bhatia."
    ],
    "title": "Perfect Curve"
  },
  {
    "no": "35",
    "id": "tip-35",
    "date": "2025-12-26",
    "topic": "Animation",
    "media": "media/35.gif",
    "lines": [
      "Need to preview your slider values smoothly? Use Animate Slider. Bonus: it captures frames straight from the Rhino viewport, so you get a sequence of results."
    ],
    "title": "Animate Slider (hands-free)"
  },
  {
    "no": "36",
    "id": "tip-36",
    "date": "2026-01-16",
    "topic": "Text",
    "media": "media/36.png",
    "lines": [
      "Need text to follow a curve? Try Text on Surface component: the surface edge becomes the guide, and Depth adds extrusion."
    ],
    "title": "Text along the Curve"
  },
  {
    "no": "37",
    "id": "tip-37",
    "date": "2026-02-06",
    "topic": "Heteroptera",
    "media": "media/37.png",
    "lines": [
      "If you work with possibilities, randomness, distributions or stats in general, check the Heteroptera plugin (by Amin Bahrami). Here’s one of my favorite components from the Uncertainty section: Curvy Point -Emitter."
    ],
    "title": "Controlled Uncertainty"
  },
  {
    "no": "38",
    "id": "tip-38",
    "date": "2026-02-20",
    "topic": "Data trees",
    "media": "media/38.png",
    "lines": [
      "Need to reorganize your data tree without summoning a spaghetti monster? 🍝 Try Replace PathsComponent . It swaps specific source paths for new target paths."
    ],
    "title": "Replace paths"
  },
  {
    "no": "39",
    "id": "tip-39",
    "date": "2026-02-27",
    "topic": "Scribble",
    "media": "media/39.gif",
    "lines": [
      "Rotate a Scribble by holding:",
      "Windows: Ctrl + drag",
      "Mac: Cmd (?) + drag"
    ],
    "title": "Because layout matters"
  },
  {
    "no": "40",
    "id": "tip-40",
    "date": "2026-03-13",
    "topic": "Optimisation",
    "media": "media/40.gif",
    "lines": [
      "When a design problem has conflicting goals, a single “best” solution often does not exist. That is where multi-criterion optimization becomes useful. One of the tools for this in Grasshopper is Octopus.",
      "Here, for example, a 2-story building is optimized to maximize floor area while minimizing shadow area. Instead of producing one “best” answer, Octopus generates a Pareto front of trade-off solutions, allowing you to choose the compromise that best fits the design intent."
    ],
    "title": "Conflicting goals."
  },
  {
    "no": "41",
    "id": "tip-41",
    "date": "2026-03-27",
    "topic": "Tree Branch",
    "media": "media/41.gif",
    "lines": [
      "Give your tree branch a fresh start. Right-click Tree Branch and disable Maintain Paths to renumber the output branches into a clean new tree"
    ],
    "title": "Spring Cleaning"
  },
  {
    "no": "42",
    "id": "tip-42",
    "date": "2026-04-17",
    "topic": "Navigation",
    "media": "media/42.gif",
    "lines": [
      "Opened a messy script and got lost in the wires? Try the “Jump To” feature in the WiresRenderer plugin. It shows exactly where each wire comes from and where it goes."
    ],
    "title": "Jump Through the Wires"
  },
  {
    "no": "43",
    "id": "tip-43",
    "date": "2026-05-01",
    "topic": "Canvas",
    "media": "media/43.gif",
    "lines": [
      "Roses are red,",
      "Violets are blue,",
      "Load from Rhino",
      "Your canvas blooms too.",
      "P.S.: learn this trick from PAZ Academy"
    ],
    "title": "Load from Rhino: Decorate Your Canvas"
  },
  {
    "no": "44",
    "id": "tip-44",
    "date": "2026-06-05",
    "topic": "Clipper",
    "media": "media/44.gif",
    "lines": [
      "Some Grasshopper components have hidden powers. One of them is Polyline Offset from the Clipper plugin. Besides creating robust offsets for complex polyline networks, its Holes (H) output can return the inner regions created during the offset operation.",
      "Useful for extracting enclosed voids from dense linework, patterns, or intersecting contours."
    ],
    "title": "Hidden powers"
  },
  {
    "no": "45",
    "id": "tip-45",
    "date": "2026-06-19",
    "topic": "Heteroptera",
    "media": "media/45.gif",
    "lines": [
      "Tired of Grasshopper recomputing your entire definition when nothing has actually changed?",
      "Event Gate component from the Heteroptera plugin only passes data when the incoming value differs from the previous one. Repeated values are ignored, preventing unnecessary downstream calculations."
    ],
    "title": "Event Gate"
  },
  {
    "no": "46",
    "id": "tip-46",
    "date": "2026-07-03",
    "topic": "Fabrication",
    "media": "media/46.png",
    "lines": [
      "Need to quickly turn a freeform mesh into a fabrication-ready waffle structure? The Bowerbird plugin includes components such as BB Waffle that help generate interlocking rib systems from meshes."
    ],
    "title": "Wunder Waffle"
  },
  {
    "no": "47",
    "id": "tip-47",
    "date": "2026-07-17",
    "topic": "Arithmetic",
    "media": "media/47.gif",
    "lines": [
      "Modulus (mod) component returns the remainder of a division. Unlike integer division, which tells us how many complete groups fit into a value, modulo tells us the position of an element within a repeating group. This makes it useful for creating repeated cycles.",
      "Index: 0 1 2 3 | 4 5 6 7 | 8 9 10 11",
      "Mod 4: 0 1 2 3 | 0 1 2 3 | 0 1 2 3",
      "In this example, Mod assigns regular labels to a set of panels. The divisor controls the cycle length and the number of panel variations before the sequence repeats.",
      "The same principle can be applied to create more complex deterministic or pseudo-random patterns."
    ],
    "title": "Modulos"
  },
  {
    "no": "48",
    "id": "tip-48",
    "date": "2026-07-31",
    "topic": "Data matching",
    "media": "media/48.gif",
    "lines": [
      "When a component receives inputs with different data-tree structures, Grasshopper must decide which structure the output should inherit. The Principal option gives you control over this decision: assign it to the input whose data-tree structure you want the output to follow."
    ],
    "title": "Principal"
  },
  {
    "no": "49",
    "id": "tip-49",
    "date": "2026-09-19",
    "topic": "Performance",
    "media": "media/49.png",
    "lines": [
      "Have you noticed the tiny dots in the upper-left corner of some components? They indicate parallel computing that divides a calculation into smaller tasks and processes them simultaneously using multiple CPU cores.",
      "• Two dots = parallel computing enabled",
      "• One dot = supported but disabled",
      "Parallel computing is a double-edged sword: it can accelerate calculations involving very large datasets, but may slow down small operations because coordinating multiple threads creates additional overhead.",
      "See the list of compatible components"
    ],
    "title": "Parallel computing",
    "link": "https://developer.rhino3d.com/guides/grasshopper/multi-treaded-components/"
  },
  {
    "no": "50",
    "id": "tip-50",
    "date": "2026-12-18",
    "topic": "Parakeet",
    "media": "media/50.gif",
    "lines": [
      "Need to connect places with minimal total length of the network?",
      "The Minimum Spanning Tree component from the Heteroptera or Parakeet plugins generates a network that connects all nodes with the minimum total edge length, without creating loops. Here is an example from Parakeet."
    ],
    "title": "Minimum Spanning Tree"
  }
];

