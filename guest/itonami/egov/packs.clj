(ns itonami.egov.packs
  "制度パックをコンパイル時に guest に埋め込む。guest は通信できない（CSP connect-src 'none'）ため。"
  (:require [clojure.edn :as edn]))

(defmacro bundled-packs []
  (mapv #(edn/read-string (slurp %))
        ["seido/jp.edn"
         "seido/us.edn"
         "seido/gb.edn"
         "seido/ee.edn"
         "seido/ca.edn"
         "seido/cn.edn"
         "seido/tw.edn"
         "seido/se.edn"
         "seido/de.edn"
         "seido/at.edn"]))
