"""Build the demo catalogue from synthetic examples."""
import json
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
LESSONS = [
    ("Your first 30 days as a supervisor", "People", "Week 1: meet each teammate and ask what slows their work down. Week 2: shadow a shift and check your observations with the team. By day 30, agree on one improvement, an owner and a review date."),
    ("Run your first one-to-one", "People", "Ask what went well this week, where support is needed and what you can take off the person's plate. Agree on one follow-up."),
    ("Give specific feedback", "People", "Describe the situation, the behavior you observed and its impact. Ask for their perspective before agreeing on a next step."),
    ("Open the shift", "Operations", "Review today's goal, confirm assignments and invite questions. Ask each owner to flag a dependency."),
    ("Hand over a shift", "Operations", "Record completed work, open issues and the next owner. Read the handover together with the incoming lead."),
    ("Review a decision", "Decisions", "Write down the options and the evidence behind each. Choose a review date so the team can learn from the outcome."),
    ("Close the week", "Decisions", "Ask the team what to keep, change and try. Pick one small experiment and agree how to evaluate it."),
]
if __name__ == "__main__":
    source = ROOT / "data/raw/Commentary - WS team manual.docx"
    if source.is_file():
        with ZipFile(source) as document:
            body = ElementTree.fromstring(document.read("word/document.xml"))
        paragraphs = [
            "".join(node.text or "" for node in paragraph.findall(".//{*}t")).strip()
            for paragraph in body.findall(".//{*}p")
        ]
        heading = next((i for i, line in enumerate(paragraphs)
                        if line.startswith("Slide 3: Preparing the workshop")), None)
        if heading is None or heading + 1 >= len(paragraphs) or not paragraphs[heading + 1]:
            raise ValueError(f"Missing workshop preparation text in {source.name}")
        LESSONS.append(("Get to know your team: prepare a team manual", "People", paragraphs[heading + 1]))
    output = ROOT / "data/processed/lessons.json"
    output.parent.mkdir(exist_ok=True, parents=True)
    output.write_text(json.dumps(LESSONS, indent=2))
