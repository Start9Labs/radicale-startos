FROM ghcr.io/kozea/radicale:3.9.4@sha256:4a257f79ff001850d3b1e94943fc303ef22f24807e2f583289c803ca24c29cff

USER root
COPY patches/ /tmp/radicale-patches/
RUN site_packages="$(/app/bin/python -c 'import site; print(site.getsitepackages()[0])')" \
    && cd "$site_packages" \
    && git apply --check /tmp/radicale-patches/*.patch \
    && git apply /tmp/radicale-patches/*.patch \
    && rm -r /tmp/radicale-patches
USER radicale
