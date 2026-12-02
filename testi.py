aakkoset = "abcdefghijklmnopqrstuvwxyz"

def salakirjoita(teksti):
    salattu_teksti = ""

    indeksi = 0

    while indeksi < len(teksti):
        kirjain = teksti[indeksi]

        indeksi_abc = aakkoset.find(kirjain)
        uusi_indeksi = indeksi_abc + 13
        
        salattu_kirjain = kirjain_aakkosissa(uusi_indeksi)
        salattu_teksti += salattu_kirjain

        indeksi += 1

    print(salattu_teksti)

def kirjain_aakkosissa(indeksi):
    korjattu_indeksi = indeksi % len(aakkoset)
    return aakkoset[korjattu_indeksi]

teksti = input("kirjoita jotain: ")
salakirjoita(teksti.lower())