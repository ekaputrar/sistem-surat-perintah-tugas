import React, { useState } from 'react'
import jsPDF from 'jspdf'

function Dashboard() {
  const [sptList, setSptList] = useState([])
  const [form, setForm] = useState({
    nomorSurat: '',
    tanggalSurat: '',
    dasarPenugasan: '',
    pegawai: [{ nama: '', nip: '', pangkat: '', jabatan: '' }],
    tujuanTugas: '',
    tanggalMulai: '',
    tanggalSelesai: '',
    tempatTugas: '',
    kendaraan: '',
    penandatangan: { nama: '', nip: '', jabatan: '' }
  })
  const [showForm, setShowForm] = useState(false)
  const [editIndex, setEditIndex] = useState(null)

  const handleAddPegawai = () => {
    setForm({
      ...form,
      pegawai: [...form.pegawai, { nama: '', nip: '', pangkat: '', jabatan: '' }]
    })
  }

  const handleRemovePegawai = (index) => {
    const updated = form.pegawai.filter((_, i) => i !== index)
    setForm({ ...form, pegawai: updated })
  }

  const handlePegawaiChange = (index, field, value) => {
    const updated = [...form.pegawai]
    updated[index][field] = value
    setForm({ ...form, pegawai: updated })
  }

  const handleSave = () => {
    if (editIndex !== null) {
      const updated = [...sptList]
      updated[editIndex] = form
      setSptList(updated)
    } else {
      setSptList([...sptList, form])
    }
    resetForm()
  }

  const resetForm = () => {
    setForm({
      nomorSurat: '',
      tanggalSurat: '',
      dasarPenugasan: '',
      pegawai: [{ nama: '', nip: '', pangkat: '', jabatan: '' }],
      tujuanTugas: '',
      tanggalMulai: '',
      tanggalSelesai: '',
      tempatTugas: '',
      kendaraan: '',
      penandatangan: { nama: '', nip: '', jabatan: '' }
    })
    setEditIndex(null)
    setShowForm(false)
  }

  const handleEdit = (index) => {
    setForm(sptList[index])
    setEditIndex(index)
    setShowForm(true)
  }

  const handleDelete = (index) => {
    setSptList(sptList.filter((_, i) => i !== index))
  }

  const generatePDF = (spt) => {
    const doc = new jsPDF()
    
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('SURAT PERINTAH TUGAS', 105, 20, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text(`Nomor: ${spt.nomorSurat}`, 105, 28, { align: 'center' })
    
    let y = 45
    
    doc.setFont('helvetica', 'bold')
    doc.text('Dasar', 20, y)
    doc.setFont('helvetica', 'normal')
    doc.text(`: ${spt.dasarPenugasan}`, 60, y)
    y += 10
    
    doc.setFont('helvetica', 'bold')
    doc.text('MEMERINTAHKAN', 105, y, { align: 'center' })
    y += 10
    
    doc.text('Kepada', 20, y)
    y += 7
    
    spt.pegawai.forEach((peg, idx) => {
      doc.setFont('helvetica', 'normal')
      doc.text(`${idx + 1}. Nama`, 25, y)
      doc.text(`: ${peg.nama}`, 60, y)
      y += 5
      doc.text('   NIP', 25, y)
      doc.text(`: ${peg.nip}`, 60, y)
      y += 5
      doc.text('   Pangkat/Gol', 25, y)
      doc.text(`: ${peg.pangkat}`, 60, y)
      y += 5
      doc.text('   Jabatan', 25, y)
      doc.text(`: ${peg.jabatan}`, 60, y)
      y += 8
    })
    
    doc.setFont('helvetica', 'bold')
    doc.text('Untuk', 20, y)
    doc.setFont('helvetica', 'normal')
    doc.text(`: ${spt.tujuanTugas}`, 60, y)
    y += 10
    
    doc.text('Hari/Tanggal', 20, y)
    doc.text(`: ${spt.tanggalMulai} s/d ${spt.tanggalSelesai}`, 60, y)
    y += 7
    
    doc.text('Tempat', 20, y)
    doc.text(`: ${spt.tempatTugas}`, 60, y)
    y += 7
    
    doc.text('Kendaraan', 20, y)
    doc.text(`: ${spt.kendaraan}`, 60, y)
    y += 15
    
    doc.text(`Dikeluarkan di`, 120, y)
    doc.text(`: SIDOARJO`, 160, y)
    y += 5
    doc.text(`Pada Tanggal`, 120, y)
    doc.text(`: ${spt.tanggalSurat}`, 160, y)
    y += 10
    
    doc.setFont('helvetica', 'bold')
    doc.text('KEPALA DINAS', 130, y)
    y += 5
    doc.text('KEPENDUDUKAN DAN PENCATATAN SIPIL', 115, y)
    y += 5
    doc.text('KABUPATEN SIDOARJO', 130, y)
    y += 20
    
    doc.setFont('helvetica', 'bold')
    doc.text(spt.penandatangan.nama, 130, y)
    y += 5
    doc.setFont('helvetica', 'normal')
    doc.text(`NIP. ${spt.penandatangan.nip}`, 130, y)
    
    doc.save(`SPT_${spt.nomorSurat.replace(/\//g, '_')}.pdf`)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">Dashboard SPT</h3>
        <button 
          onClick={() => setShowForm(true)} 
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-md transition duration-200"
        >
          + Tambah SPT
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-3 text-left">#</th>
              <th className="border px-4 py-3 text-left">Nomor Surat</th>
              <th className="border px-4 py-3 text-left">Tanggal</th>
              <th className="border px-4 py-3 text-left">Tujuan Tugas</th>
              <th className="border px-4 py-3 text-left">Pegawai</th>
              <th className="border px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {sptList.length === 0 ? (
              <tr>
                <td colSpan="6" className="border px-4 py-8 text-center text-gray-500">
                  Belum ada data SPT
                </td>
              </tr>
            ) : (
              sptList.map((spt, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="border px-4 py-3">{i + 1}</td>
                  <td className="border px-4 py-3">{spt.nomorSurat}</td>
                  <td className="border px-4 py-3">{spt.tanggalSurat}</td>
                  <td className="border px-4 py-3">{spt.tujuanTugas}</td>
                  <td className="border px-4 py-3">
                    {spt.pegawai.map(p => p.nama).join(', ')}
                  </td>
                  <td className="border px-4 py-3">
                    <div className="flex gap-2 justify-center">
                      <button 
                        onClick={() => handleEdit(i)} 
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded transition duration-200"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => generatePDF(spt)} 
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition duration-200"
                      >
                        PDF
                      </button>
                      <button 
                        onClick={() => handleDelete(i)} 
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition duration-200"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4">
              <h4 className="text-xl font-bold text-gray-800">
                {editIndex !== null ? 'Edit SPT' : 'Tambah SPT Baru'}
              </h4>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nomor Surat <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="000.1.2.3/4159/438.5.12/2025"
                    value={form.nomorSurat}
                    onChange={(e) => setForm({ ...form, nomorSurat: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Surat <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={form.tanggalSurat}
                    onChange={(e) => setForm({ ...form, tanggalSurat: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Dasar Penugasan <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Surat Plt. Kepala Dinas Kependudukan dan Pencatatan Sipil Kabupaten Sidoarjo"
                  value={form.dasarPenugasan}
                  onChange={(e) => setForm({ ...form, dasarPenugasan: e.target.value })}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-semibold text-gray-700">
                    Pegawai yang Ditugaskan <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAddPegawai}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded transition duration-200"
                  >
                    + Tambah Pegawai
                  </button>
                </div>

                {form.pegawai.map((peg, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4 mb-3 bg-gray-50">
                    <div className="flex justify-between items-center mb-3">
                      <h5 className="font-semibold text-gray-700">Pegawai {idx + 1}</h5>
                      {form.pegawai.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemovePegawai(idx)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Nama Lengkap"
                        value={peg.nama}
                        onChange={(e) => handlePegawaiChange(idx, 'nama', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="NIP"
                        value={peg.nip}
                        onChange={(e) => handlePegawaiChange(idx, 'nip', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Pangkat/Golongan (e.g., Pembina IV/a)"
                        value={peg.pangkat}
                        onChange={(e) => handlePegawaiChange(idx, 'pangkat', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Jabatan"
                        value={peg.jabatan}
                        onChange={(e) => handlePegawaiChange(idx, 'jabatan', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tujuan Tugas <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Menghadiri Forum Diskusi Rencana Strategis..."
                  value={form.tujuanTugas}
                  onChange={(e) => setForm({ ...form, tujuanTugas: e.target.value })}
                  rows="2"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Mulai <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={form.tanggalMulai}
                    onChange={(e) => setForm({ ...form, tanggalMulai: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tanggal Selesai <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={form.tanggalSelesai}
                    onChange={(e) => setForm({ ...form, tanggalSelesai: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tempat Tugas <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ruang Rapat Badan Kesatuan Bangsa dan Politik Kabupaten Sidoarjo"
                  value={form.tempatTugas}
                  onChange={(e) => setForm({ ...form, tempatTugas: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Kendaraan yang Digunakan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Kendaraan Dinas / Kendaraan Pribadi"
                  value={form.kendaraan}
                  onChange={(e) => setForm({ ...form, kendaraan: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Penandatangan <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <input
                    type="text"
                    placeholder="Nama Penandatangan"
                    value={form.penandatangan.nama}
                    onChange={(e) => setForm({ 
                      ...form, 
                      penandatangan: { ...form.penandatangan, nama: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="NIP Penandatangan"
                    value={form.penandatangan.nip}
                    onChange={(e) => setForm({ 
                      ...form, 
                      penandatangan: { ...form.penandatangan, nip: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Jabatan Penandatangan"
                    value={form.penandatangan.jabatan}
                    onChange={(e) => setForm({ 
                      ...form, 
                      penandatangan: { ...form.penandatangan, jabatan: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t px-6 py-4 flex gap-3 justify-end">
              <button 
                onClick={resetForm} 
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition duration-200"
              >
                Batal
              </button>
              <button 
                onClick={handleSave} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
              >
                Simpan SPT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard