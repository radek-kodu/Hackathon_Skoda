.PHONY: setup ingest run
setup:
	python3 -m venv --without-pip .venv

ingest:
	python3 pipelines/ingest.py

run: ingest
	python3 src/app.py
