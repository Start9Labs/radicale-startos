FROM ghcr.io/kozea/radicale:3.9.3@sha256:93f3677e53cab716562b33fa377457ffc994f684ef7df3764ec391bc51b42797

USER root
COPY patches/0001-honor-proxied-host-for-move-authority.patch /tmp/radicale-move.patch
RUN site_packages="$(/app/bin/python -c 'import site; print(site.getsitepackages()[0])')" \
    && cd "$site_packages" \
    && git apply --check /tmp/radicale-move.patch \
    && git apply /tmp/radicale-move.patch \
    && rm /tmp/radicale-move.patch
USER radicale
