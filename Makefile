.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1613 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1613 demo
grafico:
	./bin/ara1613 grafico assets/grafico.svg
serve:
	./bin/ara1613 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1613 grafico /tmp/ara1613-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1613-grafico-check.svg
	./bin/ara1613 demo > /dev/null
	./bin/ara1613 calculate exemplo/input.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__
