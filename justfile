alias b := build
alias d := dev
alias i := interactive
alias l := lint
alias u := unpack
alias p := purge
alias o := optimize
alias r := run
alias s := sync

@default:
	just --list

purge:
    echo "🗑️  Purging top‑level directories…"
    rm -rf "{{ justfile_directory() }}/public/"
    echo "✅ Purge complete!"

unpack zipfile:
    @just purge

    # Get the base name of the zip (without .zip)
    zip_name=$(basename "{{zipfile}}" .zip)

    echo "→ Unzipping {{zipfile}} …"
    -unzip "{{zipfile}}" 

    echo "→ Moving extracted files to $(pwd) …"
    # Use wildcard to match the actual simply-static directory that gets created
    mkdir -p ./public
    mv bitnami/wordpress/wp-content/uploads/simply-static/temp-files/simply-static-*/* ./public/

    echo "→ Cleaning up nested Bitnami tree …"
    rm -rf bitnami

    @just optimize

    echo "✓ Done!"

optimize:
    echo "→ Optimizing PNGs with oxipng …"
    oxipng -r .

    echo "→ Optimizing JPEGs with jpegoptim …"
    fd -e jpg -e jpeg -x jpegoptim --strip-all --max=90 '{}'

    echo "✓ Image optimization complete!"

[no-cd]
interactive *kargs:
	uv run python3 -i {{ kargs }}

[no-cd]
shell *kargs:
	uv run {{ kargs }}

lint:
	npm run lint

dev:
	@just lint
	npm run dev

build:
	@just lint
	npm run build

start:
	@just build
	npm run start

sync:
	rsync -avx \
		--exclude='.venv' \
		--exclude='__pycache__' \
		--exclude='.next' \
		--exclude='node_modules' \
		--exclude='package-lock.json' \
		--exclude='uploads' \
		--exclude='.git' \
		. kt:projects/funnel2

run:
	@just sync
	ssh kt 'cd ~/projects/funnel; npm run dev'
